"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Suspense } from "react";

function SuccessContent() {
    const searchParams = useSearchParams();
    const amount = searchParams.get("amount");
    const id = searchParams.get("id");

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center px-4">
            <div className="p-4 bg-green-100 rounded-full text-green-600 animate-bounce">
                <CheckCircle className="w-16 h-16" />
            </div>

            <div className="space-y-2">
                <h1 className="text-4xl font-bold text-primary">Thank You!</h1>
                <p className="text-xl text-muted-foreground">
                    Your donation of <span className="font-bold text-secondary">₹{amount}</span> was successful.
                </p>
                <p className="text-sm text-gray-500">Transaction ID: {id}</p>
            </div>

            <div className="p-6 bg-muted/30 rounded-xl border max-w-md w-full">
                <p className="text-muted-foreground mb-4">
                    A receipt has been sent to your email. You can also view your donation history in your dashboard.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/dashboard">
                        <Button variant="outline" className="w-full sm:w-auto">View Dashboard</Button>
                    </Link>
                    <Link href="/">
                        <Button className="w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-white">Return Home</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function DonationSuccessPage() {
    return (
        <div className="container mx-auto py-12">
            <Suspense fallback={<div className="text-center">Loading...</div>}>
                <SuccessContent />
            </Suspense>
        </div>
    );
}
