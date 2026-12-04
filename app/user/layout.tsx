"use server"

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/sidebar/AppSidebar";
import { getImageDataById, getUserByEmail } from "@/actions/actions";
import { User } from "@/types/types";
import { SideBarHeader } from "@/components/sidebar/SidebarHeader";

export default async function ImpulseAppLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const expiresAt = cookieStore.get("accessTokenExpiresAt");
    const userEmail = cookieStore.get("userEmail")
    const user = await getUserByEmail(userEmail?.value || "")
    const imageId = user.imageUrl?.split("/").pop();
    const avatarBase64 = imageId ? await getImageDataById(imageId) as string : null;

    const typedUser: User = {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        imageUrl: avatarBase64 || "/woman.jpg",
        userType: user.userType,
        accounts: user.accounts,
        createdAt: user.createdAt,
        id: user.id,
    }

    const currentTime = new Date();
    const expiresAtTime = new Date(expiresAt?.value || "");

    if (!accessToken) {
        return redirect("/");
    }

    if (currentTime > expiresAtTime) {
        return redirect("/");
    }

    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "calc(var(--spacing) * 72)",
                    "--header-height": "calc(var(--spacing) * 12)",
                } as React.CSSProperties
            }
        >
            <AppSidebar user={typedUser} variant="inset" />
            <main className="w-full flex flex-col items-start justify-start">
                <SideBarHeader />
                {children}
            </main>
        </SidebarProvider>
    );
}
