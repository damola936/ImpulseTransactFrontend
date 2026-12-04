export type ActionFunction = (prevState: unknown, formData: FormData) =>
    Promise<{ message: string, data: object | null }>

export type Account = {
    accountBalanceLimit: number,
    accountName: string,
    accountNumber: string,
    accountType: number,
    balance: number,
    createdAt: string,
    currency: number,
    id: string,
    receivedTransactions: Transaction[],
    sentTransactions: Transaction[],
    status: number,
    transactionLimit: number,
    updatedAt: string,
}

export type User = {
    accounts: Account[],
    createdAt: string,
    email: string,
    firstName: string,
    id: string,
    imageUrl: string
    lastName: string,
    userType: number
}

export type Transaction = {
    amount: number,
    fxAmount: number,
    createdAt: string,
    description: string,
    id: string,
    recipientAccountId: string,
    recipientAccountNumber: string,
    reference: string,
    senderAccountId: string,
    senderAccountNumber: string,
    status: TransactionStatus,
    type: TransactionType,
}


export enum AccountStatus {
    Active,
    Frozen,
    Closed,
    Suspended,
}

export enum AccountType {
    Child,
    Savings,
    Current,
}

export enum CurrencyType {
    Naira,
    Dollar,
    Pound,
    Euro,
    Yen,
}

export enum TransactionStatus {
    Pending,
    Completed,
    Failed,
    Reversed,
}

export enum TransactionType {
    Transfer,
    Deposit,
    Withdrawal,
    Payment,
    Reversal,
}

export enum UserType {
    Admin,
    BaseUser,
    Teller,
}

export type CreateUserRequest = {
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    createAccountRequest: CreateAccountRequest,
    imageUrl: string
}

export type CreateAccountRequest = {
    accountName: string,
    currency: CurrencyType,
    accountType: AccountType
}