import { HomeStepsData } from "@/Data/HomeStepsData"
import Image from "next/image"

function Steps() {
    return (
        <section className="w-full max-w-5xl mx-auto px-6 py-20">
            {/* Section Header */}
            <div className="text-center mb-20">
                <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3 px-3 py-1 rounded-full bg-primary/10">
                    How It Works
                </span>
                <h2 className="text-4xl font-bold mt-2">Get Started in Minutes</h2>
                <p className="text-muted-foreground mt-3 text-base max-w-md mx-auto">
                    Follow these simple steps to get started with ImpulseTransact
                </p>
            </div>

            {/* Steps List */}
            <div className="flex flex-col">
                {HomeStepsData.map((step, index) => {
                    const isEven = step.id % 2 === 0;
                    return (
                        <div key={step.id} className="relative flex flex-col">
                            {/* Connecting gradient line between cards */}
                            {index < HomeStepsData.length - 1 && (
                                <div
                                    className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-full w-[2px] h-10 z-0"
                                    style={{
                                        background: 'linear-gradient(to bottom, oklch(0.841 0.238 128.85), transparent)'
                                    }}
                                />
                            )}

                            {/* Step Card */}
                            <div className={`relative z-10 flex items-center gap-10 w-full py-10 px-8 rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 mb-10 ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>

                                {/* Text Side */}
                                <div className={`flex flex-col gap-4 flex-1 ${isEven ? 'items-end text-right' : 'items-start text-left'}`}>
                                    {/* Step badge row */}
                                    <div className={`flex items-center gap-3 ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div
                                            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground shrink-0"
                                            style={{
                                                background: 'linear-gradient(135deg, oklch(0.841 0.238 128.85), oklch(0.532 0.157 131.589))'
                                            }}
                                        >
                                            {step.id}
                                        </div>
                                        <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                                            Step {step.id}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold leading-snug">{step.title}</h3>
                                    <p className="text-muted-foreground text-base max-w-xs leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Vertical Divider */}
                                <div className="w-[1px] self-stretch bg-border/60 shrink-0" />

                                {/* Image Side */}
                                <div className="flex-1 flex items-center justify-center">
                                    <Image
                                        src={step.imageUrl}
                                        alt={step.title}
                                        width={260}
                                        height={260}
                                        className="object-contain rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default Steps