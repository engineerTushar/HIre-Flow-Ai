"use client";

import React, { useState, useEffect } from "react";
import { JDForm } from "@/components/JDForm";
import { Results } from "@/components/Results";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

interface AnalysisResult {
    overall_score: number;
    issues: {
        type: string;
        severity: "Critical" | "Warning" | "Info";
        problem_text: string;
        why_it_matters: string;
        suggested_fix: string;
    }[];
    benchmarks: string[];
}

export default function Home() {
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [limitReached, setLimitReached] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [joinWaitlist, setJoinWaitlist] = useState(false);

    const handleJoinWaitlist = () => {
        setJoinWaitlist(true);
        setTimeout(() => {
            setJoinWaitlist(false);
            setShowUpgradeModal(false);
        }, 2000);
    };

    useEffect(() => {
        checkDailyLimit();
    }, []);

    const checkDailyLimit = () => {
        const today = new Date().toISOString().split("T")[0];
        const stored = localStorage.getItem("hireflow_usage");
        if (stored) {
            const { date, count } = JSON.parse(stored);
            if (date === today && count >= 3) {
                setLimitReached(true);
            }
        }
    };

    const incrementUsage = () => {
        const today = new Date().toISOString().split("T")[0];
        const stored = localStorage.getItem("hireflow_usage");
        let count = 0;
        if (stored) {
            const data = JSON.parse(stored);
            if (data.date === today) {
                count = data.count;
            }
        }
        localStorage.setItem("hireflow_usage", JSON.stringify({ date: today, count: count + 1 }));
        if (count + 1 >= 3) {
            setLimitReached(true);
        }
    };

    const handleAnalyze = async (role: string, level: string, content: string) => {
        if (limitReached) return;

        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ role, level, content }),
            });

            if (!res.ok) {
                throw new Error("Analysis failed");
            }

            const data = await res.json();

            if (data.error) {
                throw new Error(data.error);
            }

            setResult(data);
            incrementUsage();
        } catch (err) {
            console.error(err);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen p-4 md:p-12 font-sans text-slate-900 dark:text-slate-50">
            <div className="max-w-6xl mx-auto space-y-10">
                <header className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200/20">
                    <div>
                        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">HireFlow.ai</h1>
                        <p className="text-lg text-slate-600 dark:text-slate-300 mt-2">Professional Job Description Analysis & Optimization</p>
                    </div>
                    {limitReached && (
                        <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1 rounded-full text-sm font-medium border border-amber-200">
                            <Lock className="w-4 h-4" />
                            Daily limit reached (3/3)
                        </div>
                    )}
                </header>

                {limitReached && !result ? (
                    <Card className="w-full max-w-md mx-auto mt-12 border-amber-200 bg-amber-50/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Lock className="w-5 h-5 text-amber-600" />
                                Upgrade to Pro
                            </CardTitle>
                            <CardDescription>
                                You have reached the free tier limit of 3 analyses per day.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Get unlimited analyses, batch processing, and team collaboration features with HireFlow Pro.
                            </p>
                            <Button className="w-full bg-amber-600 hover:bg-amber-700" onClick={() => setShowUpgradeModal(true)}>Upgrade Now</Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <div className="space-y-6">
                            <JDForm onSubmit={handleAnalyze} isLoading={loading} />
                            {error && (
                                <div className="p-4 bg-red-50 text-red-600 rounded-md text-sm border border-red-200">
                                    {error}
                                </div>
                            )}
                        </div>

                        <div className="space-y-6">
                            {result ? (
                                <Results data={result} />
                            ) : (
                                <div className="hidden lg:flex flex-col items-center justify-center h-[500px] border-2 border-dashed border-slate-200 rounded-xl bg-white/50 text-slate-400">
                                    <div className="text-center p-8 max-w-sm">
                                        <h3 className="font-semibold text-lg text-slate-600 mb-2">Ready to Analyze</h3>
                                        <p>Select role & level, paste your description, and let AI identify improvements.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {
                showUpgradeModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                        <Card className="w-full max-w-sm mx-4 shadow-xl scale-100 animate-in zoom-in-95 duration-200">
                            <CardHeader>
                                <CardTitle>Coming Soon</CardTitle>
                                <CardDescription>
                                    Payments are coming soon. Join the waitlist to get early access to HireFlow Pro.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {joinWaitlist ? (
                                    <div className="p-3 bg-green-50 text-green-700 rounded-md text-center text-sm font-medium border border-green-200">
                                        You've joined the waitlist!
                                    </div>
                                ) : (
                                    <Button className="w-full" onClick={handleJoinWaitlist}>
                                        Join Waitlist
                                    </Button>
                                )}
                                <Button variant="ghost" className="w-full" onClick={() => setShowUpgradeModal(false)}>
                                    Close
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                )
            }
        </main >
    );
}
