import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function VolunteerPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            <section className="bg-primary text-primary-foreground py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Join Our Community</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        Your time and skills can transform lives. Become a volunteer today.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-16 grid lg:grid-cols-2 gap-12">
                {/* Info */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Why Volunteer?</h2>
                        <ul className="space-y-4 text-lg text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <span className="text-secondary font-bold">•</span>
                                Make a tangible impact in your local community.
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-secondary font-bold">•</span>
                                Connect with like-minded changemakers.
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-secondary font-bold">•</span>
                                Gain certificate of service and valuable experience.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-card border rounded-xl p-8 shadow-sm">
                    <h3 className="text-2xl font-bold mb-6">Volunteer Registration</h3>
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="v-name">Full Name</Label>
                            <Input id="v-name" placeholder="John Doe" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="v-email">Email</Label>
                                <Input id="v-email" type="email" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="v-phone">Phone</Label>
                                <Input id="v-phone" placeholder="+91 99999 99999" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="v-city">City</Label>
                            <Input id="v-city" placeholder="Hyderabad" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="v-message">Why do you want to join?</Label>
                            <Textarea id="v-message" placeholder="I want to help because..." />
                        </div>
                        <Button className="w-full bg-secondary hover:bg-secondary/90 text-white text-lg h-12">
                            Submit Application
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
