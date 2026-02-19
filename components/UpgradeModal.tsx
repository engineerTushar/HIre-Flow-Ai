"use client"

import React from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Sparkles, X, Users, ShieldCheck, Rocket } from "lucide-react"
import { cn } from "@/lib/utils"

interface UpgradeModalProps {
    isOpen: boolean
    onClose: () => void
    onJoinWaitlist: () => void
    isJoined: boolean
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose, onJoinWaitlist, isJoined }) => {
    const [selectedPlan, setSelectedPlan] = React.useState<'pro' | 'team' | 'enterprise'>('pro')

    if (!isOpen) return null

    const planData = {
        pro: {
            title: "Pro Tier",
            tagline: "Unlimited Analysis for Power Recruiters.",
            highlight: "Pro Plan",
            features: [
                { icon: Zap, text: "Unlimited daily JD analyses" },
                { icon: Sparkles, text: "Auto-generated optimized JDs ⭐" },
                { icon: ShieldCheck, text: "Detailed score breakdown" },
                { icon: Rocket, text: "PDF reports with branding" }
            ],
            quote: '"The quality of our candidates improved by 40% after using HireFlow Pro." — HR Director at TechCorp'
        },
        team: {
            title: "Team Tier",
            tagline: "Collaborate and scale your hiring team.",
            highlight: "Team Plan",
            features: [
                { icon: Users, text: "5 users included in plan" },
                { icon: ShieldCheck, text: "ATS integration (Lever, Greenhouse)" },
                { icon: Zap, text: "Collaboration & approval workflow" },
                { icon: Rocket, text: "Team analytics dashboard" }
            ],
            quote: '"HireFlow Team has unified our recruiters and reduced time-to-hire significantly." — Talent Lead at ScaleUp'
        },
        enterprise: {
            title: "Enterprise",
            tagline: "Ultimate security, scale, and customization.",
            highlight: "Custom Plan",
            features: [
                { icon: ShieldCheck, text: "SSO/SAML & Advanced Security" },
                { icon: Zap, text: "Dedicated account manager" },
                { icon: Sparkles, text: "Custom bias training models" },
                { icon: Rocket, text: "Full API access for your systems" }
            ],
            quote: '"The custom benchmarks changed how we view talent globally." — VP of People at Global Fortune 500'
        }
    }

    const currentData = planData[selectedPlan]

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose} />

            <Card className="relative w-full max-w-5xl overflow-hidden border-none shadow-2xl animate-in zoom-in-95 fade-in duration-300 bg-white dark:bg-slate-900">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors z-10"
                >
                    <X className="w-5 h-5 text-slate-400" />
                </button>

                <div className="grid md:grid-cols-2 gap-0 min-h-[600px]">
                    {/* Left Side: Dynamic Value Prop */}
                    <div className="p-8 md:p-12 bg-blue-600 dark:bg-blue-700 text-white flex flex-col justify-center space-y-8 transition-all duration-500">
                        <div className="animate-in slide-in-from-left-4 duration-500">
                            <Badge className="bg-blue-400/30 text-white border-none mb-4 uppercase tracking-widest text-[10px]">{currentData.highlight}</Badge>
                            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                                {currentData.tagline}
                            </h2>
                        </div>

                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                            {currentData.features.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <item.icon className="w-5 h-5 text-blue-100" />
                                    </div>
                                    <p className="font-medium text-blue-50">{item.text}</p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-6 border-t border-white/10 animate-in fade-in duration-1000 delay-300">
                            <p className="text-sm text-blue-200 italic font-medium">{currentData.quote}</p>
                        </div>
                    </div>

                    {/* Right Side: Pricing / Selection */}
                    <div className="p-8 md:p-12 flex flex-col space-y-6 bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 overflow-y-auto max-h-[85vh]">
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold dark:text-white">Choose your plan</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Select the best fit for your hiring needs.</p>
                        </div>

                        <div className="grid gap-4">
                            {/* Pro Plan Card */}
                            <div
                                onClick={() => setSelectedPlan('pro')}
                                className={cn(
                                    "p-5 rounded-xl border-2 transition-all cursor-pointer relative",
                                    selectedPlan === 'pro'
                                        ? "border-blue-600 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-900/10"
                                        : "border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/50"
                                )}
                            >
                                {selectedPlan === 'pro' && (
                                    <div className="absolute -top-3 right-4">
                                        <Badge className="bg-blue-600 hover:bg-blue-600">SELECTED</Badge>
                                    </div>
                                )}
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 className="font-bold dark:text-white">Pro Tier</h4>
                                        <p className="text-[10px] text-slate-500 dark:text-slate-400">For individual recruiters</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xl font-black dark:text-white">$49</span>
                                        <span className="text-slate-400 text-xs">/mo</span>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    className={cn(
                                        "w-full font-bold shadow-md transition-all mt-2",
                                        isJoined ? "bg-green-600 hover:bg-green-600" : "bg-blue-600 hover:bg-blue-700"
                                    )}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onJoinWaitlist();
                                    }}
                                >
                                    {isJoined ? "Joined Waitlist" : "Upgrade to Pro"}
                                </Button>
                            </div>

                            {/* Team Plan Card */}
                            <div
                                onClick={() => setSelectedPlan('team')}
                                className={cn(
                                    "p-5 rounded-xl border-2 transition-all cursor-pointer relative",
                                    selectedPlan === 'team'
                                        ? "border-blue-600 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-900/10"
                                        : "border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/50"
                                )}
                            >
                                {selectedPlan === 'team' && (
                                    <div className="absolute -top-3 right-4">
                                        <Badge className="bg-blue-600 hover:bg-blue-600">SELECTED</Badge>
                                    </div>
                                )}
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 className="font-bold dark:text-white">Team Tier</h4>
                                        <p className="text-[10px] text-slate-500 dark:text-slate-400">For small teams (5 users)</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xl font-black dark:text-white">$149</span>
                                        <span className="text-slate-400 text-xs">/mo</span>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    variant={selectedPlan === 'team' ? "default" : "outline"}
                                    className={cn(
                                        "w-full font-bold mt-2",
                                        selectedPlan === 'team' && !isJoined && "bg-blue-600 hover:bg-blue-700"
                                    )}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onJoinWaitlist();
                                    }}
                                >
                                    {isJoined ? "Joined Waitlist" : "Select Team"}
                                </Button>
                            </div>

                            {/* Enterprise Plan Card */}
                            <div
                                onClick={() => setSelectedPlan('enterprise')}
                                className={cn(
                                    "p-5 rounded-xl border-2 transition-all cursor-pointer relative flex justify-between items-center",
                                    selectedPlan === 'enterprise'
                                        ? "border-blue-600 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-900/10"
                                        : "border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/50"
                                )}
                            >
                                <div>
                                    <h4 className="font-bold dark:text-white">Enterprise</h4>
                                    <p className="text-[10px] text-slate-500">Custom scale & security</p>
                                </div>
                                <span className="text-sm font-bold text-blue-600">Contact Sales</span>
                            </div>
                        </div>

                        <div className="text-center pt-2">
                            <button
                                onClick={onClose}
                                className="text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-4"
                            >
                                Continue with 3 Free Daily Analyses
                            </button>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}
