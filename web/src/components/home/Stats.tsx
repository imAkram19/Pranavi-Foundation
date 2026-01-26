import { Utensils, Users, Heart, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Stats() {
    const stats = [
        {
            label: "Meals Served",
            value: "40,000+",
            icon: Utensils,
        },
        {
            label: "Donors Joined",
            value: "1,200+",
            icon: Users,
        },
        {
            label: "Lives Impacted",
            value: "5,000+",
            icon: Heart,
        },
        {
            label: "Years of Service",
            value: "5+",
            icon: Calendar,
        },
    ];

    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <Card key={index} className="border-none shadow-sm bg-muted/30">
                            <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-3">
                                <div className="p-3 rounded-full bg-secondary/10">
                                    <stat.icon className="h-8 w-8 text-secondary" />
                                </div>
                                <h3 className="text-3xl font-bold text-primary">{stat.value}</h3>
                                <p className="text-muted-foreground font-medium">{stat.label}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
