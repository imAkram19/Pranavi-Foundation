import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
    return (
        <section className="py-20 bg-background border-t">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-4">Get in Touch</h2>
                    <p className="text-muted-foreground">
                        Have questions about volunteering or donations? We'd love to hear from you.
                    </p>
                </div>

                <form className="space-y-6 bg-muted/20 p-8 rounded-2xl border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                            <Input id="name" placeholder="John Doe" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <Input id="email" type="email" placeholder="john@example.com" className="bg-white" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-sm font-medium">Phone</label>
                            <Input id="phone" placeholder="+91 98765 43210" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                            <Input id="subject" placeholder="General Inquiry" className="bg-white" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium">Message</label>
                        <Textarea
                            id="message"
                            placeholder="How can we help you?"
                            className="bg-white min-h-[120px]"
                        />
                    </div>

                    <Button type="submit" className="w-full h-12 text-lg bg-secondary hover:bg-secondary/90 text-white">
                        Send Message
                    </Button>
                </form>
            </div>
        </section>
    );
}
