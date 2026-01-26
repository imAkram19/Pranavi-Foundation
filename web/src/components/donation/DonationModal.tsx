"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import Script from "next/script";

interface DonationModalProps {
    isOpen: boolean;
    onClose: () => void;
    causeTitle: string;
}

export function DonationModal({ isOpen, onClose, causeTitle }: DonationModalProps) {
    const [amount, setAmount] = useState<number>(500);
    const [loading, setLoading] = useState(false);

    const predefinedAmounts = [100, 500, 1000, 2500, 5000];

    const handlePayment = async () => {
        setLoading(true);
        try {
            // 1. Create Order
            const res = await fetch("/api/razorpay/order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount }),
            });
            const order = await res.json();

            if (!res.ok) throw new Error("Order creation failed");

            // 2. Open Razorpay
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_123456789", // Replace with real key in env
                amount: order.amount,
                currency: order.currency,
                name: "Pranavi Foundation",
                description: `Donation for ${causeTitle}`,
                order_id: order.id,
                handler: async function (response: any) {
                    try {
                        const verifyRes = await fetch("/api/razorpay/verify", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                                amount: order.amount / 100,
                                cause_title: causeTitle
                            }),
                        });

                        const verifyData = await verifyRes.json();
                        if (verifyRes.ok) {
                            // Redirect to success page or show success message
                            window.location.href = `/donate/success?id=${verifyData.id}&amount=${amount}`;
                        } else {
                            alert("Payment Verification Failed: " + verifyData.error);
                        }
                    } catch (err) {
                        console.error(err);
                        alert("Verification request failed");
                    }
                    onClose();
                },
                prefill: {
                    name: "Donor Name",
                    email: "donor@example.com",
                    contact: "9999999999",
                },
                theme: {
                    color: "#E23D28",
                },
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();

        } catch (error) {
            console.error(error);
            alert("Payment failed to initialize");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" />
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Make a Donation</DialogTitle>
                        <DialogDescription>
                            Supporting <strong>{causeTitle}</strong>
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-3 gap-2">
                            {predefinedAmounts.map((amt) => (
                                <Button
                                    key={amt}
                                    variant={amount === amt ? "default" : "outline"}
                                    onClick={() => setAmount(amt)}
                                    className={amount === amt ? "bg-secondary hover:bg-secondary/90 text-white" : ""}
                                >
                                    ₹{amt}
                                </Button>
                            ))}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="custom-amount">Custom Amount</Label>
                            <Input
                                id="custom-amount"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(Number(e.target.value))}
                                className="text-lg"
                            />
                        </div>

                        <Button onClick={handlePayment} disabled={loading} className="w-full bg-secondary hover:bg-secondary/90 text-white text-lg h-12">
                            {loading ? <Loader2 className="animate-spin mr-2" /> : "Donate Now"}
                        </Button>

                        <p className="text-xs text-center text-muted-foreground mt-2">
                            Secure payments powered by Razorpay.
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
