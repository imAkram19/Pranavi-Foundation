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
                        Pranavi Foundation was born from a simple yet deeply human belief — that kindness should reach every life that needs it.
                    </p>
                </div>
            </section>

            {/* Introduction & Beliefs */}
            <section className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto space-y-8 text-lg text-muted-foreground leading-relaxed">
                    <p>
                        We exist to bring care, dignity, and hope to those often forgotten: abandoned and homeless individuals, orphans, the elderly in old-age homes, struggling farmers, and voiceless animals like cows and stray dogs. We believe that every act of compassion, no matter how small, has the power to create light where there is darkness.
                    </p>
                    <p>
                        We believe that kindness is not a charity — it is a responsibility we owe to one another and to every living being we share this world with. Our foundation was born from a simple yet powerful belief: that no one should go to sleep hungry, unheard, or unloved — whether it is a child without parents, an elderly person left behind, a farmer struggling to survive, or an animal silently suffering on the streets. Every life matters, and every small act of care has the power to restore hope.
                    </p>
                </div>
            </section>

            {/* Our Model */}
            <section className="bg-muted py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-6 text-foreground">A Digital-First Approach</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            We are a fully online, impact-driven foundation focused on direct action rather than physical spaces. Every contribution we receive is used responsibly to provide food, care, and support exactly where it is needed most. Guided by empathy, transparency, and integrity, Pranavi Foundation stands as a bridge between those who wish to give and those who are quietly waiting for help.
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Donate */}
            <section className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">Why Donate to Pranavi Foundation?</h2>
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-card p-8 rounded-xl border shadow-sm">
                            <h3 className="text-xl font-semibold mb-4 text-primary">Changing Lives</h3>
                            <p className="text-muted-foreground">
                                When you donate to Pranavi Foundation, you are not donating to an organization — you are choosing to change a life. Every rupee goes directly toward feeding the hungry, caring for abandoned elders and children, supporting farmers, and protecting animals who cannot speak for themselves.
                            </p>
                        </div>
                        <div className="bg-card p-8 rounded-xl border shadow-sm">
                            <h3 className="text-xl font-semibold mb-4 text-primary">Sacred Trust</h3>
                            <p className="text-muted-foreground">
                                We believe donations are sacred, and we honor that trust with complete transparency and heartfelt responsibility. Your kindness becomes food on a plate, relief in difficult times, care for an injured animal, and hope for someone who thought they were alone.
                            </p>
                        </div>
                    </div>
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="text-xl font-medium text-foreground">
                            Together, we can turn compassion into action and create a world where giving is natural, kindness is shared, and no life is left unseen.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
