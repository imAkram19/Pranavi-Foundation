import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function FeaturedCauses() {
    const causes = [
        {
            id: 1,
            title: "Feed a Homeless Person",
            description: "Provide a hot, nutritious meal to someone sleeping on the streets.",
            amount: "₹60",
            image: "https://placehold.co/600x400/e2e8f0/1e293b?text=Food+Distribution",
            category: "Hunger Relief"
        },
        {
            id: 2,
            title: "Educate a Child",
            description: "Sponsor school supplies and tuition for an underprivileged child.",
            amount: "₹500",
            image: "https://placehold.co/600x400/e2e8f0/1e293b?text=Education+Support",
            category: "Education"
        },
        {
            id: 3,
            title: "Feed Stray Dogs",
            description: "Ensure our furry friends don't go hungry. Feed 5 dogs today.",
            amount: "₹150",
            image: "https://placehold.co/600x400/e2e8f0/1e293b?text=Animal+Care",
            category: "Animal Welfare"
        },
        {
            id: 4,
            title: "Emergency Medical Aid",
            description: "Support critical medical treatments for those who can't afford it.",
            amount: "₹1,000",
            image: "https://placehold.co/600x400/e2e8f0/1e293b?text=Medical+Aid",
            category: "Health"
        }
    ];

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12 space-y-2">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary">Featured Causes</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Your small contribution can make a massive difference.
                        Directly impact lives with transparent donations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {causes.map((cause) => (
                        <Card key={cause.id} className="group hover:shadow-lg transition-shadow border-muted flex flex-col overflow-hidden">
                            <div className="relative w-full h-48 bg-muted">
                                {/* Use a simple img tag for placeholder to avoid next/image domain config issues for now, or assume next.config handles it. 
                    I'll use a styled div with text fallback as well if image fails, but img src is robust for placeholders.
                */}
                                <img
                                    src={cause.image}
                                    alt={cause.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <Badge className="absolute top-3 right-3 bg-secondary text-white hover:bg-secondary">
                                    {cause.category}
                                </Badge>
                            </div>
                            <CardHeader className="p-5 pb-2">
                                <CardTitle className="text-xl font-bold text-primary line-clamp-1">{cause.title}</CardTitle>
                                <CardDescription className="line-clamp-2 mt-2">
                                    {cause.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-5 pt-2 flex-grow">
                                <p className="font-semibold text-lg text-secondary">
                                    Starts @ {cause.amount}
                                </p>
                            </CardContent>
                            <CardFooter className="p-5 pt-0">
                                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">
                                    Donate Now
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white">
                        View All Causes
                    </Button>
                </div>
            </div>
        </section>
    );
}
