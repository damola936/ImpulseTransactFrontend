'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Reload } from '@hugeicons/core-free-icons';


type btnSize = 'default' | 'lg' | 'sm';

interface SubmitButtonProps {
    className?: string;
    text?: string;
    size?: btnSize;
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
    onClick?: () => void;
    submittingText?: string;
    disabledCondition?: boolean;
}

export function SubmitButton({ className = "", text = "submit", size = "lg", variant = "default", onClick, submittingText, disabledCondition }: SubmitButtonProps) {
    const { pending } = useFormStatus()
    return (
        <Button onClick={onClick} type="submit" disabled={pending || disabledCondition} size={size} variant={variant} className={cn("capitalize cursor-pointer", className)}>
            {pending ? <><HugeiconsIcon icon={Reload} className='mr-2 h-4 w-4 animate-spin' /> {submittingText ?? "Please wait..."}</> : text}
        </Button>
    )
}