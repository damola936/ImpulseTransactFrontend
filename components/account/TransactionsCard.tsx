import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon } from "@hugeicons/core-free-icons"
import { Account } from "@/types/types"
import { formatBalance } from "@/lib/utils"

function TransactionsCard({ account }: { account: Account }) {
    const allTransactions = [...account.receivedTransactions, ...account.sentTransactions]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const hasTransactions = allTransactions.length > 0;

    if (hasTransactions) {
        return (
            <Card className="flex-1 [--card-spacing:--spacing(6)] transactions-card">
                <CardHeader>
                    <CardTitle className="text-lg">Recent Transactions</CardTitle>
                    <CardDescription>Your latest activity on this account</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                    {allTransactions.slice(0, 5).map((transaction) => {
                        const isRecipient = account.accountNumber === transaction.recipientAccountNumber
                        const displayAmount =
                            isRecipient && transaction.fxAmount
                                ? transaction.fxAmount
                                : transaction.amount

                        return (
                            <div key={transaction.id} className="flex justify-between items-center p-4 border rounded-md">
                                <div>
                                    <p className="font-medium">{transaction.description}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {new Date(transaction.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </p>
                                </div>
                                <p className={`font-semibold ${isRecipient ? "text-emerald-500" : "text-rose-500"}`}>
                                    {isRecipient ? "+" : "-"}{formatBalance(displayAmount, account.currency)}
                                </p>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>
        )
    }
    return (
        <Card className="transactions-card flex-1 [--card-spacing:--spacing(6)]">
            <CardHeader>
                <CardTitle className="text-lg">Recent Transactions</CardTitle>
                <CardDescription>Your latest activity on this account</CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted ring-1 ring-foreground/5">
                    <HugeiconsIcon icon={Clock01Icon} size={24} className="text-muted-foreground" />
                </div>
                <p className="text-sm font-medium">No transactions yet</p>
                <p className="max-w-[200px] text-xs text-muted-foreground">
                    Your recent transactions will appear here once you start using your account.
                </p>
            </CardContent>
        </Card>
    )
}

export default TransactionsCard