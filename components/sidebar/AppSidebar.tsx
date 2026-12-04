"use client"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { HugeiconsIcon } from "@hugeicons/react"
import { Home, Lightning, Settings, History } from "@hugeicons/core-free-icons"
import { NavItems } from "./NavItems"
import { NavUser } from "./NavUser"
import { User } from "@/types/types"

const navItems = [
    {
        label: "Dashboard",
        href: "/user",
        icon: Home,
    },
    {
        label: "Transactions",
        href: "/user/transactions",
        icon: History,
    },
    {
        label: "Settings",
        href: "/user/settings",
        icon: Settings
    }
]

function AppSidebar({ user, ...props }: { user: User } & React.ComponentProps<typeof Sidebar>) {

    const userData = {
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        avatar: user.imageUrl || "/woman.jpg"
    }

    return (
        <Sidebar collapsible="offcanvas" {...props} className="app-sidebar">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            className="data-[slot=sidebar-menu-button]:p-1.5!"
                            render={
                                <a href="#" className="flex gap-2 items-center justify-center">
                                    <HugeiconsIcon icon={Lightning} size={5} />
                                    <span className="text-base font-semibold">Impulse Transact</span>
                                </a>
                            }
                        />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavItems items={navItems} />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={userData} />
            </SidebarFooter>
        </Sidebar>
    )
}

export default AppSidebar
