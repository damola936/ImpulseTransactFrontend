import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import CustomDropdown from "../form/CustomDropdown"
import { AccountType, CurrencyType } from "@/types/types"
import { useState } from "react"
import FormContainer from "../form/FormContainer"
import { createUserAction } from "@/actions/actions"
import { SubmitButton } from "../form/buttons"

const dropdownData: Record<string, Record<number, string>> = {
    "accountType": {
        [AccountType.Child]: "Child",
        [AccountType.Current]: "Current",
        [AccountType.Savings]: "Savings"
    },
    "currencyType": {
        [CurrencyType.Dollar]: "Dollar",
        [CurrencyType.Euro]: "Euro",
        [CurrencyType.Naira]: "Naira",
        [CurrencyType.Pound]: "Pound",
        [CurrencyType.Yen]: "Yen"
    }
}

export function SignUp({ toggleAuth }: { toggleAuth: () => void }) {
    const [accountType, setAccountType] = useState("")
    const [currency, setCurrency] = useState("")
    const createUser = createUserAction.bind(null, { accountType, currency })
    return (
        <FormContainer action={createUser} className="w-full max-w-sm">
            <Card className="w-full --card-spacing:--spacing(8)">
                <CardHeader>
                    <CardTitle>Create your account</CardTitle>
                    <CardDescription>
                        Enter your details below to create an account
                    </CardDescription>
                    <CardAction>
                        <Button variant="link" onClick={toggleAuth}>Login</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <FieldGroup>
                        <div className="grid grid-cols-2 gap-2">
                            <Field>
                                <FieldLabel htmlFor="firstName">First Name</FieldLabel>
                                <Input
                                    id="firstName"
                                    type="text"
                                    placeholder="Enter your first name"
                                    name="firstName"
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="lastName">First Name</FieldLabel>
                                <Input
                                    id="lastName"
                                    type="text"
                                    placeholder="Enter your last name"
                                    name="lastName"
                                    required
                                />
                            </Field>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    name="email"
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="accountName">Account Name</FieldLabel>
                                <Input
                                    id="accountName"
                                    type="text"
                                    placeholder="Enter an account name"
                                    name="accountName"
                                    required
                                />
                            </Field>
                        </div>
                        <Field>
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password for your account"
                                name="password"
                                required
                            />
                            <FieldDescription>
                                Enter your password min(5) characters
                            </FieldDescription>
                        </Field>
                        <div className="grid grid-cols-2 gap-2">
                            <Field>
                                <FieldLabel htmlFor="accountType">Account Type</FieldLabel>
                                <CustomDropdown title="Account Type" data={
                                    Object.values(dropdownData.accountType).map((text) => ({ text }))
                                } handleChange={(value) => setAccountType(value)} />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="currencyType">Currency Type</FieldLabel>
                                <CustomDropdown title="Currency Type" data={Object.values(dropdownData.currencyType).map((text) => ({ text }))} handleChange={(value) => setCurrency(value)} />
                            </Field>
                        </div>
                        <Field>
                            <FieldLabel htmlFor="imageUrl">Profile Image</FieldLabel>
                            <Input
                                id="imageUrl"
                                type="file"
                                placeholder="Add your profile image"
                                name="imageUrl"
                                className="cursor-pointer"
                                accept="image/*"
                            />
                        </Field>
                    </FieldGroup>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <SubmitButton className="w-full" text="Sign Up" />
                    <Button variant="outline" className="w-full">
                        SignUp with Google
                    </Button>
                </CardFooter>
            </Card>
        </FormContainer>
    )
}
