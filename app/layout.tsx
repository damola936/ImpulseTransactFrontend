import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import {ThemeProvider} from "@/components/global/theme-provider";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Impulse Transact | Microfinance App",
  description: "A Modern Microfinance Transaction Web App",
  icons: {
    icon: "/impulse-logo-icon.svg",
    shortcut: "/impulse-logo-icon.svg",
    apple: "/impulse-logo-icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning={true}
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-screen w-full bg-background relative overflow-x-hidden">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <TooltipProvider>
          {/* Gradient blobs */}
          <div aria-hidden="true" style={{
            position: 'absolute', top: '00px', left: '0px',
            width: '500px', height: '500px', borderRadius: '50%',
            background: 'radial-gradient(circle, oklch(0.841 0.238 128.85 / 0.3) 0%, transparent 70%)',
            filter: 'blur(70px)', pointerEvents: 'none', zIndex: 0,
          }} />
          <div aria-hidden="true" style={{
            position: 'absolute', top: '0px', right: '0px',
            width: '420px', height: '420px', borderRadius: '50%',
            background: 'radial-gradient(circle, oklch(0.648 0.2 131.684 / 0.2) 0%, transparent 70%)',
            filter: 'blur(90px)', pointerEvents: 'none', zIndex: 0,
          }} />
          {children}
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
      </body>
    </html>
  );
}
