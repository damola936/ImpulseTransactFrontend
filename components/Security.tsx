import Image from "next/image"
import { Button } from "./ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { Shield, Key, Fingerprint, DocumentValidationIcon } from "@hugeicons/core-free-icons"

const securityFeatures = [
    {
        icon: Key,
        title: "End-to-End Encryption",
        description: "Your data is secured with AES-256 encryption at rest and TLS 1.3 in transit, ensuring military-grade protection.",
    },
    {
        icon: Fingerprint,
        title: "Biometric Authentication",
        description: "Seamlessly and securely authorize transactions using Face ID, Touch ID, or hardware security keys.",
    },
    {
        icon: Shield,
        title: "AI Fraud Detection",
        description: "Our machine learning models analyze hundreds of signals in real-time to prevent unauthorized transactions before they happen.",
    },
    {
        icon: DocumentValidationIcon,
        title: "SOC 2 Type II Certified",
        description: "We are audited regularly and comply with strict industry standards to keep your funds and data safe.",
    }
];

function Security() {
    return (
        <section className="w-full max-w-5xl mx-auto px-6 py-24">
            {/* Section Header */}
            <div className="text-center mb-16 flex flex-col items-center justify-center">
                <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-primary/10 mb-6">
                    <HugeiconsIcon icon={Shield} size={16} className="text-primary" />
                    <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                        Trust & Security
                    </span>
                </div>

                <h2 className="text-4xl font-bold mt-2">
                    Bank-Grade Security by Default
                </h2>

                <p className="text-muted-foreground mt-4 text-base max-w-xl mx-auto">
                    With Impulse Transact, your money is protected by the most advanced security infrastructure in the market. We take security seriously so you don't have to.
                </p>

                <div className="mt-8 flex items-center gap-4">
                    <Button className="cursor-pointer">Learn More</Button>
                    <Button variant="outline" className="cursor-pointer">Read Whitepaper</Button>
                </div>
            </div>

            {/* Security Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                {securityFeatures.map((feature, index) => (
                    <div
                        key={index}
                        className="relative p-8 rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden group"
                    >
                        {/* Subtle background glow effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 mb-6 border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                            <HugeiconsIcon icon={feature.icon} size={24} className="text-primary" />
                        </div>

                        <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Compliance Banner */}
            <div className="mt-12 p-6 rounded-2xl border border-border/60 bg-muted/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                <div>
                    <h4 className="font-semibold text-foreground">Fully Regulated & Compliant</h4>
                    <p className="text-sm text-muted-foreground mt-1">Deposits held in tier-1 regulated banking institutions with FDIC/FSCS pass-through insurance.</p>
                </div>
                <div className="flex gap-4 shrink-0 opacity-60">
                    <span className="text-xs font-bold border border-foreground/20 px-2 py-1 rounded">PCI-DSS</span>
                    <span className="text-xs font-bold border border-foreground/20 px-2 py-1 rounded">GDPR</span>
                    <span className="text-xs font-bold border border-foreground/20 px-2 py-1 rounded">SOC2</span>
                </div>
            </div>
        </section>
    )
}

export default Security