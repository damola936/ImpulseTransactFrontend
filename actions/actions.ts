"use server"

import { validateWithZodSchema, LoginSchema, TransactionSchema, CreateUserRequestSchema } from "../schemas/schema";
import axios, { AxiosRequestConfig } from "axios";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import api from "@/lib/api"

const AccountTypeHardCoded: Record<string, number> = {
    "child": 0,
    "savings": 1,
    "current": 2
}

const CurrencyTypeHardCoded: Record<string, number> = {
    "naira": 0,
    "dollar": 1,
    "pound": 2,
    "euro": 3,
    "yen": 4
}

const renderError = (error: unknown): { message: string, data: object | null } => {
    let message = "Something went wrong";

    if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;

        if (typeof responseData == "string") {
            message = responseData;
        }
        else if (responseData && typeof responseData == "object") {
            message = "message" in responseData
                ? responseData.message
                : error.message;
        }
        else {
            message = error.message;
        }
    }
    return {
        message,
        data: null
    }
}

const getAuthHeaders = async () => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    return {
        'Authorization': `Bearer ${accessToken}`,
        'Accept': 'application/json'
    }
}

const generateIdempotencyKey = (): string => {
    return crypto.randomUUID();
}

export async function logInUser(prevState: unknown, formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const validatedFields = validateWithZodSchema(LoginSchema, { email, password });
    const { email: validatedEmail, password: validatedPassword } = validatedFields;

    const options = {
        method: "POST",
        url: `${api.defaults.baseURL}/auth/login`,
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        data: {
            email: validatedEmail,
            password: validatedPassword,
        },
    }

    try {
        const response = await api.request(options);

        const cookieStore = await cookies();
        cookieStore.set("accessToken", response.data.accessToken, { httpOnly: true, secure: true, path: "/" });
        cookieStore.set("refreshToken", response.data.refreshToken, { httpOnly: true, secure: true, path: "/" });
        if (response.data.accessTokenExpiresAt) {
            cookieStore.set("accessTokenExpiresAt", response.data.accessTokenExpiresAt, { httpOnly: true, secure: true, path: "/" });
        }
        cookieStore.set("userEmail", validatedEmail, { httpOnly: true, secure: true, path: "/" })
    } catch (error: unknown) {
        return renderError(error);
    }

    redirect("/user");
}

export const getUserByEmail = async (email: string) => {

    const options = {
        method: 'GET',
        url: `${api.defaults.baseURL}/users/${email}`,
        headers: await getAuthHeaders()
    }

    try {
        const response = await api.request(options);
        return response.data;
    } catch (error) {
        return renderError(error);
    }
}

export const logOutUser = async () => {
    const cookieStore = await cookies();
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");
    cookieStore.delete("accessTokenExpiresAt");
    cookieStore.delete("userEmail");
    return { message: "User logged out successfully", data: null }
}

export async function createTransaction(accountData: {
    senderAccountNumber: string,
    recipientAccountNumber: string
},
    prevState: unknown,
    formData: FormData) {

    const { senderAccountNumber, recipientAccountNumber } = accountData;
    const data = {
        senderAccountNumber,
        recipientAccountNumber,
        amount: formData.get("amount"),
        description: formData.get("description") as string
    }
    const verifiedData = validateWithZodSchema(TransactionSchema, data)
    const { amount, recipientAccountNumber: rAccNo,
        senderAccountNumber: sAccNo, description } = verifiedData;

    if (senderAccountNumber == recipientAccountNumber) {
        return { message: "You cannot transfer to your own account", data: null };
    }

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    const options = {
        method: 'POST',
        url: `${api.defaults.baseURL}/transactions`,
        headers: {
            'Idempotency-key': generateIdempotencyKey(),
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
        },
        data: {
            senderAccountNumber: sAccNo,
            recipientAccountNumber: rAccNo,
            amount,
            description
        }
    }

    try {
        await api.request(options)
    }
    catch (error) {
        console.error(error)
        return renderError(error)
    }
    revalidatePath("/user")
    return { message: "Successful transaction", data: null }
}

export async function fetchAccountDetailsByAccountNumber(accNo: string) {
    const options = {
        method: 'GET',
        url: `${api.defaults.baseURL}/accounts/${accNo}`,
        headers: await getAuthHeaders()
    }
    try {
        const response = await api.request(options);
        return response.data;
    } catch (error) {
        return renderError(error);
    }
}

export async function createUserAction(otherData: { accountType: string, currency: string },
    prevState: unknown, formData: FormData) {
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const accountName = formData.get("accountName") as string;
    const imageUrl = formData.get("imageUrl") as File | null;

    // Prevent less than 5mb images
    if (imageUrl) {
        if (imageUrl.size > 5 * 1024 * 1024) {
            return { message: "Image size must be less than 5mb", data: null };
        }
    }

    const accountTypeValue = AccountTypeHardCoded[otherData.accountType?.toLowerCase()];
    const currencyTypeValue = CurrencyTypeHardCoded[otherData.currency?.toLowerCase()];

    const verifiedData = validateWithZodSchema(CreateUserRequestSchema, {
        firstName, lastName, email, password,
        accountName, currency: currencyTypeValue, accountType: accountTypeValue, imageUrl
    });

    const { firstName: validatedFirstName, lastName: validatedLastName,
        email: validatedEmail, password: validatedPassword,
        accountName: validatedAccountName, currency: validatedCurrency,
        accountType: validatedAccountType, imageUrl: validatedUrl } = verifiedData;

    const requestFormData = new FormData();
    requestFormData.append('firstName', validatedFirstName);
    requestFormData.append('lastName', validatedLastName);
    requestFormData.append('email', validatedEmail);
    requestFormData.append('password', validatedPassword);
    requestFormData.append('currency', String(validatedCurrency));
    requestFormData.append('accountType', String(validatedAccountType));
    requestFormData.append('accountName', validatedAccountName);
    if (validatedUrl) {
        requestFormData.append('image.file', validatedUrl);
    }
    // for now, null, in future if allow external hosted image urls
    requestFormData.append('imageUrl', "");

    const options = {
        method: 'POST',
        url: `${api.defaults.baseURL}/auth/signup`,
        data: requestFormData,
        headers: {
            'Content-Type': 'multipart/form-data',
        }
    }

    try {
        await api.request(options);
    } catch (error) {
        return renderError(error);
    }

    revalidatePath("/authentication");
    return { message: "User created successfully", data: null };
}

export const getImageDataById = async (imageId: string) => {
    if (!imageId) return { message: "Image ID is required", data: null }
    const options: AxiosRequestConfig = {
        method: 'GET',
        url: `${api.defaults.baseURL}/files/${imageId}`,
        headers: await getAuthHeaders(),
        responseType: 'arraybuffer'
    }
    try {
        const response = await api.request(options);
        const contentType = response.headers['content-type'] || 'image/jpeg';
        const base64 = Buffer.from(response.data).toString('base64');
        // Returns: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
        return `data:${contentType};base64,${base64}`;
    } catch (error) {
        return renderError(error);
    }
}

export const getAllUserTransactions = async ({ page, pageSize, type, status, search }:
    { page: number, pageSize: number, type: string, status: string, search: string }
) => {
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('pageSize', String(pageSize));
    if (type) params.set('type', type);
    if (status) params.set('status', status);
    if (search) params.set('search', search);

    const options = {
        method: 'GET',
        url: `${api.defaults.baseURL}/transactions?${params.toString()}`,
        headers: await getAuthHeaders()
    }
    try {
        const { data } = await api.request(options);
        return data;
    } catch (error) {
        return renderError(error);
    }
}