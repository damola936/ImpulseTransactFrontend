import { z } from "zod";

export function validateWithZodSchema<T>(schema: z.ZodType<T>, data: unknown): T {
    const result = schema.safeParse(data)
    if (!result.success) {
        const errors = result.error.issues.map((error) => error.message)
        const uniqueErrors = Array.from(new Set(errors))
        throw new Error(uniqueErrors.join(" "))
    }
    return result.data
}

export const LoginSchema = z.object({
    email: z.email(),
    password: z.string()
        .min(5, { message: "Password cannot be less than 5 characters" })
})

export const TransactionSchema = z.object({
    amount: z.preprocess((val) => val == null || (typeof val == "string" && val.trim() == "") ? undefined : typeof val == "string" ? Number(val) : val, z.number({ error: (issue) => issue.input === undefined ? "Amount cannot be empty" : "Amount must be a valid number" }).min(1, { message: "Amount cannot be less than 1" })),
    recipientAccountNumber: z.string().min(10, { message: "Recipient account number cannot be less than 10 characters" }),
    senderAccountNumber: z.string().min(10, { message: "Sender account number cannot be less than 10 characters" }),
    description: z.string().min(3, { message: "Description cannot be less than 3 characters" }).nullable(),
})

export const CreateUserRequestSchema = z.object({
    email: z.email(),
    password: z.string().min(5, { message: "Password must be at least 5 characters" }),
    firstName: z.string(),
    lastName: z.string(),
    accountName: z.string().min(3, { message: "Account name cannot be less than 3 characters" }),
    currency: z.number().min(0, { message: "Currency is required" }),
    accountType: z.number().min(0, { message: "Account type is required" }),
    imageUrl: z.file().nullable()
})