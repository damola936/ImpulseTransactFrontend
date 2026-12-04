"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    CardAction,
} from "@/components/ui/card"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { HugeiconsIcon } from "@hugeicons/react"
import {
    ArrowDown01Icon,
    MoneyReceive01Icon,
} from "@hugeicons/core-free-icons"
import { useEffect, useState } from "react"
import TransactionsCard from "./TransactionsCard"
import { Separator } from "../ui/separator"
import TransactionForm from "./TransactionForm"
import { Account } from "@/types/types"
import { formatBalance } from "@/lib/utils"
import {
    ACCOUNT_STATUS_LABELS, ACCOUNT_STATUS_STYLES,
    ACCOUNT_TYPE_LABELS, ACCOUNT_TYPE_STYLES, CURRENCY_LABELS, CURRENCY_SYMBOLS
} from "@/lib/utils"
import {initiateTour} from "@/lib/tour"

// ─── Helpers ─────────────────────────────────────────────────────────────────

function Badge({ label, styleClass }: { label: string; styleClass: string }) {
    return (
        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styleClass}`}>
            {label}
        </span>
    )
}

// ─── Account selector dropdown ────────────────────────────────────────────────

function AccountSelectorDropdown({
    accounts,
    selectedId,
    onSelect,
}: {
    accounts: Account[]
    selectedId: string
    onSelect: (id: string) => void
}) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium transition hover:bg-muted focus:outline-none">
                Switch account
                <HugeiconsIcon icon={ArrowDown01Icon} size={12} strokeWidth={2} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Your Accounts</DropdownMenuLabel>
                    {accounts.map((acc) => (
                        <DropdownMenuItem
                            key={acc.id}
                            onClick={() => onSelect(acc.id)}
                            className={acc.id === selectedId ? "bg-accent" : ""}
                        >
                            <div className="flex w-full items-center justify-between gap-2">
                                <div className="flex flex-col">
                                    <span className="font-medium">{acc.accountName}</span>
                                    <span className="text-xs text-muted-foreground font-mono">
                                        •••• {acc.accountNumber.slice(-4)}
                                    </span>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className="text-xs font-medium">
                                        {formatBalance(acc.balance, acc.currency)}
                                    </span>
                                    <div className="flex gap-1">
                                        <Badge
                                            label={ACCOUNT_TYPE_LABELS[acc.accountType] ?? "—"}
                                            styleClass={ACCOUNT_TYPE_STYLES[acc.accountType] ?? "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"}
                                        />
                                        <Badge
                                            label={CURRENCY_LABELS[acc.currency] ?? "—"}
                                            styleClass="bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"
                                        />
                                        <Badge
                                            label={ACCOUNT_STATUS_LABELS[acc.status] ?? "—"}
                                            styleClass={ACCOUNT_STATUS_STYLES[acc.status] ?? "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"}
                                        />
                                    </div>
                                </div>
                            </div>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Open new account</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

// ─── Main component ────────────────────────────────────────────────────────────

interface AccountOverviewProps {
    accounts: Account[]
}

function AccountOverview({ accounts }: AccountOverviewProps) {
    const [hasDoneTour] = useState(
        () => typeof window !== "undefined" && Boolean(window.localStorage.getItem("hasDoneTour"))
    )
    const [selectedId, setSelectedId] = useState<string>(accounts?.[0]?.id ?? "")
    const account = accounts?.find((a) => a.id === selectedId) ?? accounts?.[0]

    useEffect(() => {
        console.log(hasDoneTour)
        if (account && !hasDoneTour) {
            initiateTour()
        }
    }, [account, hasDoneTour])

    if (!account) {
        return (
            <p className="text-sm text-muted-foreground px-6">No accounts found.</p>
        )
    }

    const currencySymbol = CURRENCY_SYMBOLS[account.currency] ?? "?"
    const currencyLabel = CURRENCY_LABELS[account.currency] ?? "?"
    const typeLabel = ACCOUNT_TYPE_LABELS[account.accountType] ?? "Unknown"
    const typeStyle = ACCOUNT_TYPE_STYLES[account.accountType] ?? "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"
    const statusLabel = ACCOUNT_STATUS_LABELS[account.status] ?? "Unknown"
    const statusStyle = ACCOUNT_STATUS_STYLES[account.status] ?? "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"

    return (
        <div className="flex flex-col gap-6 px-4 md:px-6 lg:flex-row lg:items-start">

            {/* ── Account Card ── */}
            <Card className="account-card flex-1">
                <CardHeader className="hidden lg:block">
                    <div className="flex flex-col gap-1">
                        <CardTitle className="text-lg">{account.accountName}</CardTitle>
                        <CardDescription className="font-mono text-xs tracking-widest">
                            •••• •••• {account.accountNumber.slice(-4)}
                        </CardDescription>
                    </div>

                    {/* Conditional: only show when user has more than 1 account */}
                    {accounts.length > 1 && (
                        <CardAction>
                            <AccountSelectorDropdown
                                accounts={accounts}
                                selectedId={selectedId}
                                onSelect={setSelectedId}
                            />
                        </CardAction>
                    )}
                </CardHeader>
                <Separator className="hidden lg:block" />

                <CardContent className="flex flex-col gap-6 -mb-(--card-spacing)">
                    {/* Tags row */}
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge label={typeLabel} styleClass={typeStyle} />
                        <Badge label={statusLabel} styleClass={statusStyle} />
                        <Badge
                            label={currencyLabel}
                            styleClass="bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"
                        />
                    </div>

                    {/* Balance */}
                    <div className="flex flex-col gap-0.5">
                        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                            Available Balance
                        </p>
                        <p className="font-heading text-4xl font-semibold tracking-tight">
                            {formatBalance(account.balance, account.currency)}
                        </p>
                    </div>

                    {/* Details grid */}
                    <div className="hidden lg:grid grid-cols-2 gap-x-4 gap-y-5 bg-muted/40 p-5 text-sm ring-1 ring-foreground/5 -mx-(--card-spacing) px-(--card-spacing)">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">Account Type</span>
                            <div className="max-w-[70px]">
                                <Badge label={typeLabel} styleClass={typeStyle} />
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">Currency</span>
                            <span className="font-medium">{currencySymbol} {currencyLabel}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">Balance Limit</span>
                            <span className="font-medium">
                                {formatBalance(account.accountBalanceLimit, account.currency)}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">Transaction Limit</span>
                            <span className="font-medium">
                                {formatBalance(account.transactionLimit, account.currency)}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">Status</span>
                            <div className="max-w-[80px]">
                                <Badge label={statusLabel} styleClass={statusStyle} />
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">Opened</span>
                            <span className="font-medium">
                                {new Date(account.createdAt).toLocaleDateString("en-GB", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                })}
                            </span>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="gap-2 border-t border-border/50 pt-4 mt-2 lg:mt-0">
                    <TransactionForm senderAccountNumber={account.accountNumber} />
                    <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-muted px-4 py-2.5 text-xs font-semibold text-foreground ring-1 ring-foreground/10 transition hover:bg-muted/70 active:scale-95 cursor-pointer">
                        <HugeiconsIcon icon={MoneyReceive01Icon} size={14} strokeWidth={2.5} />
                        Top Up
                    </button>
                </CardFooter>
            </Card>

            {/* ── Recent Transactions Placeholder ── */}
            <TransactionsCard account={account} />

        </div>
    )
}

export default AccountOverview
