import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative w-full h-[600px] flex items-center justify-center bg-muted overflow-hidden">
            {/* Placeholder Background */}
            <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                <span className="text-4xl font-bold text-gray-500 opacity-20">
                    [Hero Image Placeholder: Emotional background of children/feeding]
                </span>
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight drop-shadow-md">
                    Feeding Hopes, <br className="hidden md:block" />
                    Building Futures.
                </h1>

                <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto drop-shadow">
                    Join Pranavi Foundation in our mission to eradicate hunger and provide education
                    for underprivileged children across India.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <Link href="/causes">
                        <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white min-w-[180px] h-12 text-lg">
                            Donate Now
                        </Button>
                    </Link>
                    <Link href="/dashboard">
                        <Button size="lg" className="bg-accent hover:bg-accent/90 text-white min-w-[180px] h-12 text-lg">
                            Track Your Donation
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
