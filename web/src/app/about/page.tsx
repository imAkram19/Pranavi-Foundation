import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Heart } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Hero */}
            <section className="bg-primary text-primary-foreground py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">About Pranavi Foundation</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        Dedicated to eradicating hunger and empowering the next generation through education.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="bg-secondary/5 border-secondary/20">
                        <CardContent className="p-8 text-center space-y-4">
                            <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-secondary">
                                <Target className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-primary">Our Mission</h2>
                            <p className="text-lg text-muted-foreground">
                                To ensure no child sleeps hungry and every underprivileged individual
                                gets access to basic education and healthcare.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="bg-accent/5 border-accent/20">
                        <CardContent className="p-8 text-center space-y-4">
                            <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-yellow-600">
                                <Heart className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-primary">Our Vision</h2>
                            <p className="text-lg text-muted-foreground">
                                A world where compassion drives action, and communities come together
                                to uplift the most vulnerable among us.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Story */}
            <section className="bg-muted py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
                    <div className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed">
                        <p>
                            Founded in 2020 during the peak of the global pandemic, Pranavi Foundation started as a small initiative
                            to feed migrant workers stranded in Hyderabad. What began as a few hundred meals a day has now grown into
                            a movement that has served over 40,000 meals.
                        </p>
                        <p>
                            We realized that hunger was just one symptom of a larger problem. Education and healthcare were equally
                            inaccessible to many. Today, we run multiple programs ranging from daily food drives to sponsoring
                            school fees for children in slums.
                        </p>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="text-center space-y-3">
                            <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto overflow-hidden">
                                <img src={`https://placehold.co/200?text=Member+${i}`} alt="Team Member" className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-xl font-semibold">Team Member {i}</h3>
                            <p className="text-secondary font-medium">Co-Founder</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
