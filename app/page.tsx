import MainSection from "@/components/MainSection";
import LiveMetrics from "@/components/LiveMetrics";
import Steps from "@/components/Steps";
import Security from "@/components/Security";
import Footer from "@/components/Footer";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const cookieStore = await cookies();
  const expiresAt = cookieStore.get("accessTokenExpiresAt");
  const expiresAtTime = new Date(expiresAt?.value || "");

  if (expiresAtTime > new Date()) {
    redirect("/user");
  }

  return (
    <div>
      <MainSection />
      <LiveMetrics />
      <Steps />
      <Security />
      <Footer/>
    </div>
  );
}
