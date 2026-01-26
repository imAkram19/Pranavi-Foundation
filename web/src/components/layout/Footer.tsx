import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-muted text-muted-foreground border-t">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand & Approx */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground">Pranavi Foundation</h3>
                        <p className="text-sm leading-relaxed">
                            Serving humanity with trust and transparency. Join us in making a
                            difference today.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <Link href="#" className="hover:text-secondary transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-secondary transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-secondary transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/about" className="hover:text-secondary">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/causes" className="hover:text-secondary">
                                    Our Causes
                                </Link>
                            </li>
                            <li>
                                <Link href="/volunteer" className="hover:text-secondary">
                                    Volunteer
                                </Link>
                            </li>
                            <li>
                                <Link href="/gallery" className="hover:text-secondary">
                                    Gallery
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Causes */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground">Top Causes</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/causes/food" className="hover:text-secondary">
                                    Feed the Hungry
                                </Link>
                            </li>
                            <li>
                                <Link href="/causes/education" className="hover:text-secondary">
                                    Educate a Child
                                </Link>
                            </li>
                            <li>
                                <Link href="/causes/animals" className="hover:text-secondary">
                                    Animal Welfare
                                </Link>
                            </li>
                            <li>
                                <Link href="/causes/health" className="hover:text-secondary">
                                    Medical Aid
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground">Contact Us</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                                <span>
                                    123 Charity Lane, City Name,
                                    <br />
                                    State, India - 500001
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-secondary shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-secondary shrink-0" />
                                <span>info@pranavifoundation.org</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-muted-foreground/20 mt-12 pt-8 text-center text-sm">
                    <p>© {new Date().getFullYear()} Pranavi Foundation. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
