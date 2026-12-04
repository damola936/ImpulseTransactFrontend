import { createTransaction, fetchAccountDetailsByAccountNumber } from "../../actions/actions"
import { SubmitButton } from "../form/buttons"
import FormContainer from "../form/FormContainer"
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, Dialog, DialogTrigger } from "../ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Account } from "@/types/types"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useState } from "react"

function TransactionForm({ senderAccountNumber }: { senderAccountNumber: string }) {
  const [open, setOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [accNo, setAccNo] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [accountDetails, setAccountDetails] = useState<{ name: string, accountNumber: string } | null>(null)

  const createTransactionAction = createTransaction.bind(null,
    { senderAccountNumber: senderAccountNumber, recipientAccountNumber: accountDetails?.accountNumber ?? accNo })

  const handleFetchAccountDetails = async () => {
    const accountDetails = await fetchAccountDetailsByAccountNumber(accNo);
    const typedAccountDetails: Account = accountDetails as Account
    setAccountDetails({ name: typedAccountDetails.accountName, accountNumber: typedAccountDetails.accountNumber });
  }

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => {
      // Block closing if the form is currently pending
      if (!nextOpen && isPending) return
      setOpen(nextOpen)
    }} disablePointerDismissal={isPending}>
      <DialogTrigger render={
        <button className=" transaction-button flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90 active:scale-95 cursor-pointer">
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2.5} />
          Send Money
        </button>
      } />
      <DialogContent className="max-w-md">
        <FormContainer action={createTransactionAction} onPendingChange={setIsPending} onSuccess={() => setOpen(false)} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>Make a Transfer</DialogTitle>
            <DialogDescription>
              Enter the details for the transfer
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="accNo">Enter the account number of the recipient</Label>
              <div className="flex gap-2">
                <Input id="accNo" name="accNo" value={accNo} onChange={(e) => setAccNo(e.target.value)} />
                <Button type="button" variant="outline" className="cursor-pointer" onClick={handleFetchAccountDetails}>
                  Verify
                </Button>
              </div>
              {accountDetails != null &&
                <div className="p-2 border rounded flex flex-col justify-center items-center mt-2 text-sm">
                  <p>Recipient: <span className="text-primary">{accountDetails.name}</span></p>
                  <p className="text-muted-foreground text-xs">Account Number: {accountDetails.accountNumber}</p>
                </div>
              }
            </Field>
            <Field>
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" name="amount" type="number" min={1} step="any" required value={amount} onChange={(e) => setAmount(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter your description here" />
            </Field>
          </FieldGroup>
          <SubmitButton text="Send Money" submittingText="Don't close the form while processing..." disabledCondition={accountDetails === null || amount.trim() === "" || description.trim() === "" || description.length < 3} />
        </FormContainer>
      </DialogContent>
    </Dialog>
  )
}

export default TransactionForm