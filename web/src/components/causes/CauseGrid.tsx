import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cause } from "@/lib/services/causes";

interface CauseGridProps {
    causes: Cause[];
}

export function CauseGrid({ causes }: CauseGridProps) {
    if (causes.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No causes found at the moment.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {causes.map((cause) => (
                <Card key={cause.id} className="group hover:shadow-lg transition-shadow border-muted flex flex-col overflow-hidden">
                    <div className="relative w-full h-48 bg-muted">
                        <img
                            src={cause.image_url || `https://placehold.co/600x400/e2e8f0/1e293b?text=${encodeURIComponent(cause.title)}`}
                            alt={cause.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {cause.category && (
                            <Badge className="absolute top-3 right-3 bg-secondary text-white hover:bg-secondary">
                                {cause.category.name}
                            </Badge>
                        )}
                    </div>
                    <CardHeader className="p-5 pb-2">
                        <CardTitle className="text-xl font-bold text-primary line-clamp-1">{cause.title}</CardTitle>
                        <CardDescription className="line-clamp-2 mt-2">
                            {cause.short_description || cause.description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-5 pt-2 flex-grow">
                        <div className="flex justify-between items-center text-sm mb-4">
                            <span className="text-muted-foreground">Raised: ₹{cause.raised_amount}</span>
                            {cause.target_amount && (
                                <span className="text-muted-foreground">Goal: ₹{cause.target_amount}</span>
                            )}
                        </div>
                        <p className="font-semibold text-lg text-secondary">
                            Starts @ ₹{cause.min_donation_amount}
                        </p>
                    </CardContent>
                    <CardFooter className="p-5 pt-0">
                        <Link href={`/causes/${cause.slug}`} className="w-full">
                            <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">
                                Donate Now
                            </Button>
                        </Link>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
