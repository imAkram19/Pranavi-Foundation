import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, User } from "lucide-react";

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    // Fetch donations for this user (by email match for now as we don't force login before donation yet)
    // In a full app, we would match by user_id or link prev donations.
    const { data: donations } = await supabase
        .from('donations')
        .select('*')
        .eq('donor_email', user.email)
        .order('created_at', { ascending: false });

    return (
        <div className="min-h-screen bg-muted/20 pb-20">
            {/* Header */}
            <div className="bg-background border-b py-8">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-primary">My Dashboard</h1>
                        <p className="text-muted-foreground">Welcome back, {user.email}</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="gap-2">
                            <User className="w-4 h-4" /> Profile
                        </Button>
                        <form action="/auth/signout" method="post">
                            <Button variant="ghost" className="text-destructive hover:text-destructive/90">
                                Sign Out
                            </Button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Donation History</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {!donations || donations.length === 0 ? (
                                <div className="text-center py-12 text-muted-foreground">
                                    No donations found linked to this email.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {donations.map((donation) => (
                                        <div key={donation.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 border rounded-lg bg-card shadow-sm gap-4">
                                            <div>
                                                <h4 className="font-bold text-lg">{donation.cause_title || "General Donation"}</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    {new Date(donation.created_at).toLocaleDateString()} at {new Date(donation.created_at).toLocaleTimeString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                                <Badge variant={donation.status === 'success' ? 'default' : 'destructive'}>
                                                    {donation.status?.toUpperCase()}
                                                </Badge>
                                                <span className="font-bold text-lg text-secondary">₹{donation.amount}</span>
                                                <Button size="sm" variant="outline" className="gap-2">
                                                    <Download className="w-4 h-4" /> Receipt
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
