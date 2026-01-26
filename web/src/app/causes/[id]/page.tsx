import { notFound } from "next/navigation";
import { getCauseBySlug } from "@/lib/services/causes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Share2, Lock } from "lucide-react";
import { DonationCard } from "@/components/causes/DonationCard";

interface CausePageProps {
    params: {
        id: string; // "id" here maps to the slug in the URL
    };
}

export const revalidate = 3600;

export default async function CausePage({ params }: CausePageProps) {
    const { id } = await params;
    const cause = await getCauseBySlug(id);

    if (!cause) {
        notFound();
    }

    const percentage = cause.target_amount
        ? Math.min(100, (cause.raised_amount / cause.target_amount) * 100)
        : 0;

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Banner / Hero */}
            <div className="relative h-[400px] w-full bg-muted">
                <img
                    src={cause.image_url || `https://placehold.co/1200x600/e2e8f0/1e293b?text=${encodeURIComponent(cause.title)}`}
                    alt={cause.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-8 container mx-auto">
                    {cause.category && (
                        <Badge className="mb-4 bg-secondary text-white hover:bg-secondary text-lg px-4 py-1">
                            {cause.category.name}
                        </Badge>
                    )}
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{cause.title}</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Description & Tabs */}
                <div className="lg:col-span-2 space-y-8">
                    <Tabs defaultValue="story" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 mb-8">
                            <TabsTrigger value="story">Story</TabsTrigger>
                            <TabsTrigger value="proof">Proof & Updates</TabsTrigger>
                            <TabsTrigger value="donors">Recent Donors</TabsTrigger>
                        </TabsList>

                        <TabsContent value="story" className="space-y-6">
                            <div className="prose max-w-none text-muted-foreground text-lg leading-relaxed">
                                {cause.description}
                            </div>
                        </TabsContent>

                        <TabsContent value="proof">
                            <div className="bg-muted/30 p-8 rounded-xl text-center space-y-4">
                                <p className="text-muted-foreground">
                                    Photos and videos of the distribution will be uploaded here after the event.
                                    Every donor gets proof directly via WhatsApp/Email.
                                </p>
                            </div>
                        </TabsContent>

                        <TabsContent value="donors">
                            <div className="bg-muted/30 p-8 rounded-xl text-center space-y-4">
                                <p className="text-muted-foreground">
                                    Be the first to donate to this cause!
                                </p>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Right Column: Donation Card */}
                <div className="lg:col-span-1">
                    <DonationCard cause={cause} />
                </div>
            </div>
        </div>
    );
}
