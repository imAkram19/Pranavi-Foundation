import { ShieldCheck, Camera, Video, UserCheck } from "lucide-react";

export function Transparency() {
    const steps = [
        {
            icon: UserCheck,
            title: "Donor Recognition",
            description: "Your name is instantly added to our live donor list."
        },
        {
            icon: Camera,
            title: "Photo Proof",
            description: "Receive photos of the distribution directly to your dashboard."
        },
        {
            icon: Video,
            title: "Video Assurance",
            description: "Watch video clips of food drives and events you supported."
        }
    ];

    return (
        <section className="py-20 bg-muted">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-primary mb-4">100% Transparency Promise</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        We believe trust is earned. That's why we show you exactly where your money goes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center p-8 bg-background rounded-xl shadow-sm border space-y-4">
                            <div className="p-4 bg-secondary/10 rounded-full text-secondary">
                                <step.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-primary">{step.title}</h3>
                            <p className="text-muted-foreground">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
