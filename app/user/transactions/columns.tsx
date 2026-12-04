"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { type DataTableFeatures } from "./data-table-features"
import { Transaction } from "@/types/types"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUp } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export const columnHelper = createColumnHelper<DataTableFeatures, Transaction>();

export const columns = columnHelper.columns([
    columnHelper.accessor("amount", {
        header: "Amount",
        cell: ({ row }) => {
            const amount = String(row.getValue("amount"))
            const isNegative = amount.includes("-")

            if (isNegative) {
                return <div className="text-rose-500 font-semibold">
                    {amount}
                </div>
            }
            else {
                return <div className="text-emerald-500 font-semibold">
                    {amount}
                </div>
            }
        }
    }),
    columnHelper.accessor("status", {
        header: "Status"
    }),
    columnHelper.accessor("createdAt", {
        header: ({ column }) => {
            return (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                    Date <HugeiconsIcon icon={ArrowUp} className="ml-2 h-4 w-4" />
                </Button>
            )
        }
    }),
    columnHelper.accessor("senderAccountNumber", {
        header: "From",
    }),
    columnHelper.accessor("recipientAccountNumber", {
        header: "To"
    }),
    columnHelper.accessor("description", {
        header: ({ column }) => {
            return (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                    Description
                    <HugeiconsIcon icon={ArrowUp} className="ml-2 h-4 w-4" />
                </Button>
            )
        }
    }),
    columnHelper.accessor("type", {
        header: "Type"
    }),
    columnHelper.display({
        id: "actions",
        cell: ({ row }) => {
            const transactions = row.original

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="ghost" className="w-8 h-8" />}>
                        <span className="sr-only">Open Menu</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => navigator.clipboard.writeText(transactions.id)}>
                            Copy transaction ID
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View Transaction</DropdownMenuItem>
                        <DropdownMenuItem>View payment details</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        }
    })
])