"use client"

import { ActionFunction } from "@/types/types"
import { useActionState, useEffect, useRef } from "react"
import { toast } from "sonner";

const initialState = {
    message: "",
    data: null
}

interface FormContainerProps {
    action: ActionFunction
    children: React.ReactNode
    className?: string
    onPendingChange?: (isPending: boolean) => void
    onSuccess?: () => void
}

export default function FormContainer({ action, children, className,
    onPendingChange, onSuccess }: FormContainerProps) {
    const [state, formAction, isPending] = useActionState(action, initialState)
    const onSuccessRef = useRef(onSuccess)
    const lastStateRef = useRef(state)

    useEffect(() => {
        onSuccessRef.current = onSuccess
    }, [onSuccess])


    // Notify parent whenever pending state changes
    useEffect(() => {
        onPendingChange?.(isPending)
    }, [isPending, onPendingChange])

    useEffect(() => {
        if (lastStateRef.current === state) {
            lastStateRef.current = state
        }

        if (state.message) {
            toast(state.message)
        }

        if (state.message == "Successful transaction") {
            onSuccessRef.current?.()
        }
    }, [state])
    return (
        <form action={formAction} className={className}>
            {children}
        </form>
    )
}