import { Button } from "@/components/ui/button";

export function VolunteerCTA() {
    return (
        <section className="relative py-24 bg-primary text-white overflow-hidden">
            {/* Abstract Background Elements */}
            <div className="absolute inset-0 bg-neutral-900">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -ml-32 -mb-32"></div>
            </div>

            <div className="container relative z-10 mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    Be the Change You Want to See
                </h2>
                <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                    Join our community of over 500+ volunteers. Whether it's distributing food,
                    teaching kids, or organizing events, your time can transform lives.
                </p>
                <Button size="lg" className="h-14 px-8 text-lg bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-full shadow-lg shadow-secondary/20 transition-all hover:scale-105">
                    Become a Volunteer
                </Button>
            </div>
        </section>
    );
}
