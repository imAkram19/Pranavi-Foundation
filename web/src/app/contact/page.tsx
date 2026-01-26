import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            <section className="bg-primary text-primary-foreground py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        Have questions? We're here to help you help others.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-16 grid lg:grid-cols-2 gap-16">
                {/* Contact Info */}
                <div className="space-y-10">
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-secondary/10 p-3 rounded-full text-secondary">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Phone</h3>
                                    <p className="text-muted-foreground">9390327264</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-secondary/10 p-3 rounded-full text-secondary">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Email</h3>
                                    <p className="text-muted-foreground">pranavifoundation@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-secondary/10 p-3 rounded-full text-secondary">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Location</h3>
                                    <p className="text-muted-foreground">
                                        Hyderabad, India<br />
                                        <span className="text-sm opacity-80">(Fully Online Operations)</span>
                                    </p>
                                </div>
                            </div>

                            <div className="border-t pt-6 mt-6">
                                <h3 className="font-bold text-xl mb-2 text-primary">Leadership</h3>
                                <p className="font-semibold text-lg">Sindhu Kantiwada</p>
                                <p className="text-muted-foreground">President of the Foundation</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-accent/10 border border-accent/20 rounded-xl">
                        <div className="flex items-center gap-3 mb-2">
                            <MessageSquare className="w-6 h-6 text-accent-foreground" />
                            <h3 className="font-bold text-lg text-accent-foreground">Chat with us</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Need immediate assistance? Chat with us on WhatsApp.
                        </p>
                        <Button variant="outline" className="w-full border-green-600 text-green-700 hover:bg-green-50">
                            Open WhatsApp
                        </Button>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-card border rounded-xl p-8 shadow-sm">
                    <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="c-name">Your Name</Label>
                            <Input id="c-name" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="c-email">Email Address</Label>
                            <Input id="c-email" type="email" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="c-subject">Subject</Label>
                            <Input id="c-subject" placeholder="General Inquiry" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="c-message">Message</Label>
                            <Textarea id="c-message" placeholder="How can we help?" className="min-h-[150px]" />
                        </div>
                        <Button className="w-full bg-secondary hover:bg-secondary/90 text-white text-lg h-12">
                            Send Message
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
