import { getCauses } from "@/lib/services/causes";
import { CauseGrid } from "@/components/causes/CauseGrid";

// Revalidate every hour
export const revalidate = 3600;

export default async function CausesPage() {
    const causes = await getCauses();

    return (
        <div className="min-h-screen bg-background pb-20">
            <section className="bg-primary text-primary-foreground py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Our Causes</h1>
                    <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                        Choose a cause that speaks to your heart. Every donation is transparent
                        and goes directly to those in need.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12">
                {/* Future: Add CategoryFilter here */}
                <CauseGrid causes={causes} />
            </div>
        </div>
    );
}
