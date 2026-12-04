const metrics = [
    {
        value: "$4.8B+",
        label: "Processed Annually",
        sub: "Across 140+ currencies & regions",
    },
    {
        value: "< 350ms",
        label: "Median Settlement",
        sub: "Faster than any traditional rail",
    },
    {
        value: "99.999%",
        label: "Platform Uptime",
        sub: "Guaranteed SLA — always on",
    },
    {
        value: "10,000+",
        label: "Active Businesses",
        sub: "From startups to enterprises",
    },
]

function LiveMetrics() {
    return (
        <section className="w-full max-w-5xl mx-auto px-6 py-30 mt-20">
            {/* Section Header */}
            <div className="text-center mb-12">
                <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3 px-3 py-1 rounded-full bg-primary/10">
                    By The Numbers
                </span>
                <h2 className="text-4xl font-bold mt-2">
                    Trusted by 10,000+ fast-growing <br />
                    businesses & finance teams
                </h2>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm overflow-hidden">
                {metrics.map((metric, index) => (
                    <div
                        key={metric.label}
                        className={`relative flex flex-col items-center text-center gap-1.5 px-6 py-10 
                            hover:bg-primary/5 transition-colors duration-200
                            ${index < metrics.length - 1 ? 'md:border-r border-border/60' : ''}
                            ${index < 2 ? 'border-b md:border-b-0 border-border/60' : ''}
                        `}
                    >
                        {/* Big Gradient Number */}
                        <span
                            className="text-3xl lg:text-4xl font-black leading-none"
                            style={{
                                backgroundImage: 'linear-gradient(135deg, oklch(0.841 0.238 128.85), oklch(0.532 0.157 131.589))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            {metric.value}
                        </span>

                        {/* Primary Label */}
                        <p className="text-sm font-semibold text-foreground mt-1">{metric.label}</p>

                        {/* Secondary Context */}
                        <p className="text-xs text-muted-foreground leading-snug">{metric.sub}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default LiveMetrics