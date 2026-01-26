import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SpecialCampaign() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 border rounded-3xl p-6 md:p-12 bg-muted/30">

                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 relative min-h-[400px]">
                        {/* Placeholder for Special Campaign Image */}
                        <div className="w-full h-full min-h-[300px] md:min-h-[400px] bg-gray-300 rounded-2xl flex items-center justify-center text-center p-8">
                            <span className="text-gray-500 font-medium">
                                [Image Placeholder: Birthday Celebration / Feeding Event]
                            </span>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        <div className="inline-block px-4 py-1.5 bg-accent/20 text-accent-foreground font-semibold rounded-full text-sm">
                            Current Campaign
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-primary leading-tight">
                            Celebrate Your Birthday by Feeding the Hungry
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Make your special day even more meaningful. Sponsor a meal for
                            homeless families or children in orphanages. Receive a personalized
                            video greeting and blessings from those you help.
                        </p>

                        <ul className="space-y-3 text-foreground pt-2">
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-secondary" />
                                Feed 50 people for just ₹2,500
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-secondary" />
                                Receive Video Proof & Thank You Card
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-secondary" />
                                Tax Benefits (80G)
                            </li>
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <Link href="/causes/birthday">
                                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white w-full sm:w-auto">
                                    Sponsor a Meal
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white w-full sm:w-auto">
                                    Contact for Details
                                </Button>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
