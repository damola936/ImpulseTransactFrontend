"use client"

import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { IconSvgObject } from "@hugeicons/core-free-icons/types"
import { HugeiconsIcon } from "@hugeicons/react"
import { usePathname } from "next/navigation"
import Link from "next/link"

export function NavItems({
    items,
}: {
    items: {
        label: string
        href: string
        icon?: IconSvgObject
    }[]
}) {
    const currentPath = usePathname()
    return (
        <SidebarGroup>
            <SidebarGroupContent className="flex flex-col gap-2">
                <SidebarMenu>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.label}>
                            <SidebarMenuButton
                                tooltip={item.label}
                                className={currentPath === item.href ? `bg-primary text-primary-foreground ${item.label.toLowerCase()}` : `${item.label.toLowerCase()}`}
                                render={<Link href={item.href} />}
                            >
                                {item.icon && <HugeiconsIcon icon={item.icon} size={5} />}
                                <span>{item.label}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}
