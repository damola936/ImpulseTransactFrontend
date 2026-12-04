"use server"

import { getUserByEmail } from "@/actions/actions"
import { cookies } from "next/headers"
import { User } from "@/types/types"
import AccountOverview from "@/components/account/AccountOverview"

export default async function ImpulseAppHomePage() {
  const cookieStore = await cookies()
  const userEmail = cookieStore.get("userEmail")
  const user = await getUserByEmail(userEmail?.value || "")
  const typedUser: User = {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    imageUrl: user.imageUrl,
    userType: user.userType,
    accounts: user.accounts,
    createdAt: user.createdAt,
    id: user.id,
  }
  return (
    <div className="flex flex-1 flex-col w-full">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <AccountOverview accounts={typedUser.accounts} />
        </div>
      </div>
    </div>
  )
}