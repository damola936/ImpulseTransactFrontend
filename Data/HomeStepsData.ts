export interface HomeSteps {
    id: number
    title: string
    imageUrl: string
    description: string
}

export const HomeStepsData: HomeSteps[] = [
    {
        id: 1,
        title: "Create an account",
        imageUrl: "/step1.png",
        description: "Sign up and complete the verification process to get started."
    },
    {
        id: 2,
        title: "Fill in Details",
        imageUrl: "/step2.png",
        description: "Fill in other necessary details to create your account wallet."
    },
    {
        id: 3,
        title: "Send and receive money",
        imageUrl: "/step3.png",
        description: "Start transacting with blazing speeds in just a few clicks"
    }
]