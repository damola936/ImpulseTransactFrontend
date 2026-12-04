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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import FormContainer from "../form/FormContainer"
import { logInUser } from "@/actions/actions"
import { SubmitButton } from "../form/buttons"

export function Login({ toggleAuth }: { toggleAuth: () => void }) {
    return (
        <FormContainer action={logInUser} className="w-full max-w-sm">
            <Card className="w-full --card-spacing:--spacing(8)">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                    <CardAction>
                        <Button variant="link" onClick={toggleAuth}>Sign Up</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center">
                                <Label htmlFor="password">Password</Label>
                                <a
                                    href="#"
                                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                >
                                    Forgot your password?
                                </a>
                            </div>
                            <Input id="password" type="password" name="password" required placeholder="Enter your password" />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <SubmitButton text="Login" className="w-full" size="default" />
                    <Button variant="outline" className="w-full">
                        Login with Google
                    </Button>
                </CardFooter>
            </Card>
        </FormContainer >
    )
}
