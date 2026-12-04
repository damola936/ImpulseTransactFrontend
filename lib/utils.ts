export { cn } from "cn"
import { AccountStatus, AccountType, CurrencyType, TransactionStatus, TransactionType } from "@/types/types"

// ─── Enum label/style maps ───────────────────────────────────────────────────

export const ACCOUNT_TYPE_LABELS: Record<number, string> = {
    [AccountType.Child]: "Child",
    [AccountType.Savings]: "Savings",
    [AccountType.Current]: "Current",
}

export const ACCOUNT_TYPE_STYLES: Record<number, string> = {
    [AccountType.Child]: "bg-violet-500/10 text-violet-500 ring-violet-500/20",
    [AccountType.Savings]: "bg-emerald-500/10 text-emerald-500 ring-emerald-500/20",
    [AccountType.Current]: "bg-sky-500/10 text-sky-500 ring-sky-500/20",
}

export const ACCOUNT_STATUS_LABELS: Record<number, string> = {
    [AccountStatus.Active]: "Active",
    [AccountStatus.Frozen]: "Frozen",
    [AccountStatus.Closed]: "Closed",
    [AccountStatus.Suspended]: "Suspended",
}

export const ACCOUNT_STATUS_STYLES: Record<number, string> = {
    [AccountStatus.Active]: "bg-emerald-500/10 text-emerald-500 ring-emerald-500/20",
    [AccountStatus.Frozen]: "bg-sky-500/10 text-sky-400 ring-sky-500/20",
    [AccountStatus.Closed]: "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20",
    [AccountStatus.Suspended]: "bg-rose-500/10 text-rose-500 ring-rose-500/20",
}

export const CURRENCY_SYMBOLS: Record<number, string> = {
    [CurrencyType.Naira]: "₦",
    [CurrencyType.Dollar]: "$",
    [CurrencyType.Pound]: "£",
    [CurrencyType.Euro]: "€",
    [CurrencyType.Yen]: "¥",
}

export const CURRENCY_LABELS: Record<number, string> = {
    [CurrencyType.Naira]: "NGN",
    [CurrencyType.Dollar]: "USD",
    [CurrencyType.Pound]: "GBP",
    [CurrencyType.Euro]: "EUR",
    [CurrencyType.Yen]: "JPY",
}

export const TRANSACTION_TYPE: Record<TransactionType, string> = {
    [TransactionType.Transfer]: "Transfer",
    [TransactionType.Deposit]: "Deposit",
    [TransactionType.Withdrawal]: "Withdrawal",
    [TransactionType.Payment]: "Bill Payment",
    [TransactionType.Reversal]: "Reversal",
}


export const TRANSACTION_STATUS: Record<TransactionStatus, string> = {
    [TransactionStatus.Pending]: "Pending",
    [TransactionStatus.Completed]: "Completed",
    [TransactionStatus.Failed]: "Failed",
    [TransactionStatus.Reversed]: "Reversed"
}

// ──────────────────────────────────────────────────────────────────────────────────────────────────────

export function formatBalance(amount: number | null | undefined, currency: number) {
    const symbol = CURRENCY_SYMBOLS[currency] ?? "?"
    const finalAmount = amount ?? 0
    return `${symbol}${finalAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
