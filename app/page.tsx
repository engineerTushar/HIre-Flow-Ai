"use client";

import React, { useState, useEffect } from "react";
import { JDForm } from "@/components/JDForm";
import { Results } from "@/components/Results";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Loader2, Zap, AlertTriangle, Lock, Sparkles, User as UserIcon } from "lucide-react";
import { findBestMatch } from "@/lib/textUtils";
import { UpgradeModal } from "@/components/UpgradeModal";

interface AnalysisResult {
    overall_score: number;
    detailed_scores: {
        clarity: number;
        inclusiveness: number;
        structure: number;
        market_competitiveness: number;
        candidate_attractiveness: number;
    };
    issues: {
        id: string;
        type: string;
        severity: "Critical" | "Warning" | "Info";
        problem_text: string;
        why_it_matters: string;
        suggested_fix: string;
    }[];
    benchmarks: {
        industry_comparison: string;
        time_to_hire_impact: string;
        market_data: string[];
    };
    metrics: {
        applicant_impact: {
            diversity_increase: string;
            barriers_count: number;
        };
        readability: {
            score: number;
            grade_level: string;
            reading_time: string;
        };
    };
    skills_analysis: {
        impossible_combinations: string[];
        missing_standard_skills: string[];
    };
    optimized_jd: string;
}

export default function Home() {
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [loadingStep, setLoadingStep] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [limitReached, setLimitReached] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [joinWaitlist, setJoinWaitlist] = useState(false);
    const [currentJD, setCurrentJD] = useState("");

    // User Management (Local Storage based)
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admintk209@gmail.com";

    const loadingSteps = [
        "Analyzing tone and clarity...",
        "Evaluating inclusiveness and bias...",
        "Checking market competitiveness...",
        "Scanning for skill realism...",
        "Generating optimized version..."
    ];

    useEffect(() => {
        // Load session from local storage
        const savedEmail = localStorage.getItem("hireflow_session");
        if (savedEmail) {
            setUserEmail(savedEmail);
            setIsAdmin(savedEmail === ADMIN_EMAIL);
        }
        checkDailyLimit();
    }, [userEmail]);

    const checkDailyLimit = () => {
        if (isAdmin) {
            setLimitReached(false);
            return;
        }

        const today = new Date().toISOString().split("T")[0];
        const stored = localStorage.getItem("hireflow_usage");
        if (stored) {
            const { date, count } = JSON.parse(stored);
            if (date === today && count >= 3) {
                setLimitReached(true);
            } else if (date !== today) {
                setLimitReached(false);
            }
        } else {
            setLimitReached(false);
        }
    };

    const incrementUsage = () => {
        if (isAdmin) return;

        const today = new Date().toISOString().split("T")[0];
        const stored = localStorage.getItem("hireflow_usage");
        let count = 0;
        if (stored) {
            const data = JSON.parse(stored);
            if (data.date === today) {
                count = data.count + 1;
            } else {
                count = 1;
            }
        } else {
            count = 1;
        }
        localStorage.setItem("hireflow_usage", JSON.stringify({ date: today, count }));

        if (count >= 3) {
            setLimitReached(true);
        }
    };

    const handleAdminLogin = () => {
        const email = prompt("Enter Admin Email to unlock Pro access[only for admin - testing purpose]:");
        if (email) {
            localStorage.setItem("hireflow_session", email);
            setUserEmail(email);
            setIsAdmin(email === ADMIN_EMAIL);
            if (email !== ADMIN_EMAIL) {
                alert("Email not recognized. Continuing as Free user.");
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("hireflow_session");
        setUserEmail(null);
        setIsAdmin(false);
    };

    // ... handleAnalyze, handleApplyFix, etc. remain the same ...
    const handleAnalyze = async (role: string, level: string, content: string, additionalInfo?: any) => {
        if (limitReached && !isAdmin) {
            setShowUpgradeModal(true);
            return;
        }

        setLoading(true);
        setCurrentJD(content);
        setError(null);

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ role, level, content, additionalInfo }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "Analysis failed");

            setResult(data);
            incrementUsage();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleApplyFix = async (issue: any) => {
        if (!currentJD) return;
        const problem = issue.problem_text;
        const match = findBestMatch(currentJD, problem);

        if (match.found) {
            const textToReplace = match.bestMatch || problem;
            const newContent = currentJD.replace(textToReplace, issue.suggested_fix);
            setCurrentJD(newContent);
            if (result) {
                setResult({
                    ...result,
                    issues: result.issues.filter(i => i.id !== issue.id)
                });
            }
        } else {
            setError(`Text not found, applying as smart improvement.`);
            setCurrentJD(currentJD + "\n\n" + issue.suggested_fix);
            if (result) {
                setResult({
                    ...result,
                    issues: result.issues.filter(i => i.id !== issue.id)
                });
            }
            setTimeout(() => setError(null), 3000);
        }
    };

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (loading) {
            interval = setInterval(() => {
                setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
            }, 2000);
        } else {
            setLoadingStep(0);
        }
        return () => clearInterval(interval);
    }, [loading]);

    return (
        <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-100 dark:selection:bg-blue-900/40">
            <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
                <header className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-4xl font-black tracking-tighter bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">HireFlow.ai</h1>
                            <Badge variant="secondary" className="border-none bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">Beta</Badge>
                        </div>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mt-2 tracking-tight">
                            {isAdmin ? "Admin Console Running" : "Transform your job descriptions with data-driven AI"}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        {isAdmin ? (
                            <>
                                <Badge className="bg-blue-600 text-white border-none py-1.5 px-3">
                                    <Sparkles className="w-3.5 h-3.5 mr-1" /> PRO - ADMIN
                                </Badge>
                                <Button variant="ghost" size="sm" onClick={handleLogout} className="rounded-full text-xs text-slate-400 hover:text-red-500">
                                    Exit Admin
                                </Button>
                            </>
                        ) : (
                            <Button variant="ghost" size="sm" onClick={handleAdminLogin} className="rounded-full text-slate-400 hover:text-blue-500">
                                <UserIcon className="w-4 h-4 mr-1" /> Login
                            </Button>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => document.documentElement.classList.toggle('dark')} className="rounded-full border border-transparent hover:border-slate-200 dark:hover:border-slate-800">
                            Theme
                        </Button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-5 space-y-6">
                        <JDForm onSubmit={handleAnalyze} isLoading={loading} initialContent={currentJD} />
                        {loading && (
                            <div className="p-6 bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl space-y-4 animate-in fade-in zoom-in-95 duration-300">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                                        <p className="font-semibold text-blue-900 dark:text-blue-300">{loadingSteps[loadingStep]}</p>
                                    </div>
                                    <span className="text-xs font-bold text-blue-500">{Math.round(((loadingStep + 1) / loadingSteps.length) * 100)}%</span>
                                </div>
                                <Progress value={((loadingStep + 1) / loadingSteps.length) * 100} className="h-2 bg-blue-100 dark:bg-blue-900/30" />
                            </div>
                        )}
                        {error && (
                            <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm border border-red-200 dark:border-red-900/50 flex items-center gap-3 shadow-sm">
                                <AlertTriangle className="w-5 h-5 shrink-0" />
                                {error}
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-7">
                        {result ? (
                            <Results data={result} onApplyFix={handleApplyFix} originalContent={currentJD} />
                        ) : (
                            <div className="hidden lg:flex flex-col items-center justify-center min-h-64 h-full border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-white/50 dark:bg-slate-900/50 text-slate-400 p-12 transition-all hover:border-blue-400/50 hover:bg-blue-50/5 dark:hover:bg-blue-900/5">
                                <div className="text-center max-w-sm space-y-4">
                                    <div className="mx-auto w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mb-4 rotate-3 hover:rotate-0 transition-transform">
                                        <Zap className="w-10 h-10 text-slate-300" />
                                    </div>
                                    <h3 className="font-black text-2xl text-slate-800 dark:text-slate-200 tracking-tight">Ready for Insights</h3>
                                    <p className="text-sm leading-relaxed">Paste your job description to see detailed scores, bias detection, and one-click "Self-Healing" AI fixes.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <UpgradeModal
                isOpen={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                onJoinWaitlist={() => setJoinWaitlist(true)}
                isJoined={joinWaitlist}
            />
        </main>
    );
}
