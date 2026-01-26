"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Lock, Share2 } from "lucide-react";
import { DonationModal } from "@/components/donation/DonationModal";
import { Cause } from "@/lib/services/causes";

export function DonationCard({ cause }: { cause: Cause }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Safe percentage calculation
    const percentage = cause.target_amount
        ? Math.min(100, (cause.raised_amount / cause.target_amount) * 100)
        : 0;

    return (
        <>
            <div className="sticky top-24 bg-card border rounded-2xl shadow-sm p-6 space-y-6">
                <div>
                    <div className="flex justify-between text-sm mb-2 font-medium">
                        <span>Raised: <span className="text-secondary text-lg font-bold">₹{cause.raised_amount.toLocaleString()}</span></span>
                        {cause.target_amount && (
                            <span className="text-muted-foreground">Goal: ₹{cause.target_amount.toLocaleString()}</span>
                        )}
                    </div>
                    {cause.target_amount && (
                        <Progress value={percentage} className="h-3 bg-secondary/20" />
                    )}
                </div>

                <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Choose Donation Amount</h3>
                    <div className="grid grid-cols-3 gap-2">
                        {[100, 500, 1000].map((amt) => (
                            <Button
                                key={amt}
                                variant="outline"
                                onClick={() => setIsModalOpen(true)}
                                className="border-primary/20 hover:border-secondary hover:text-secondary group"
                            >
                                ₹{amt}
                            </Button>
                        ))}
                    </div>
                </div>

                <Button
                    size="lg"
                    onClick={() => setIsModalOpen(true)}
                    className="w-full h-14 text-xl font-bold bg-secondary hover:bg-secondary/90 text-white shadow-md shadow-secondary/20"
                >
                    Donate Now
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                    <Lock className="w-3 h-3" />
                    Secure payment via Razorpay
                </div>

                <div className="pt-4 border-t">
                    <Button variant="ghost" className="w-full flex gap-2">
                        <Share2 className="w-4 h-4" /> Share this Cause
                    </Button>
                </div>
            </div>

            <DonationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                causeTitle={cause.title}
            />
        </>
    );
}
