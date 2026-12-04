import { getAllUserTransactions, getUserByEmail } from "@/actions/actions"
import { cookies } from "next/headers"
import { DataTable } from "./data-table"
import { columns } from "./columns"
import { formatBalance } from "@/lib/utils"
import { Transaction } from "@/types/types"
import { TRANSACTION_STATUS, TRANSACTION_TYPE } from "@/lib/utils"


async function TransactionsPage() {
    const cookieStore = await cookies();
    const email = cookieStore.get("userEmail")?.value;

    // 1. Fetch user to obtain their registered accounts
    const user = await getUserByEmail(email || "");
    // 1. Map user account numbers to their respective currency
    const accountCurrencyMap = new Map<string, number>(
        user?.accounts?.map((acc: { accountNumber: string; currency: number }) => [acc.accountNumber, acc.currency]) || []
    );

    // 2. Fetch transactions
    const transactions = await getAllUserTransactions({
        page: 1,
        pageSize: 20,
        type: "",
        status: "",
        search: ""
    });

    // 3. Filter: User is either sender (debit) or recipient (credit)
    const currentUserTransactions = (transactions || []).filter((t: Transaction) =>
        accountCurrencyMap.has(t.senderAccountNumber) ||
        accountCurrencyMap.has(t.recipientAccountNumber)
    );

    const formattedTransactions = (currentUserTransactions || []).map((t: Transaction) => {
        const isSender = accountCurrencyMap.has(t.senderAccountNumber);
        const isRecipient = accountCurrencyMap.has(t.recipientAccountNumber);
        const currency = isSender
            ? accountCurrencyMap.get(t.senderAccountNumber)
            : accountCurrencyMap.get(t.recipientAccountNumber);

        const rawAmount = !isSender && isRecipient && t.fxAmount
            ? t.fxAmount
            : t.amount;

        return {
            id: t.id,
            amount: isSender ? `-${formatBalance(rawAmount, currency ?? 0)}` : `+${formatBalance(rawAmount, currency ?? 0)}`,
            status: TRANSACTION_STATUS[t.status],
            createdAt: new Date(t.createdAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
            }),
            senderAccountNumber: t.senderAccountNumber,
            recipientAccountNumber: t.recipientAccountNumber,
            description: t.description,
            type: TRANSACTION_TYPE[t.type]
        }
    })

    return (
        <div className="flex flex-1 flex-col w-full">
            <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
                    <DataTable columns={columns} data={formattedTransactions} />
                </div>
            </div>
        </div>
    );
}

export default TransactionsPage;
