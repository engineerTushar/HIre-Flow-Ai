import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface JDFormProps {
    onSubmit: (role: string, level: string, content: string, additionalInfo?: any) => void;
    isLoading: boolean;
    initialContent?: string;
}

export const JDForm: React.FC<JDFormProps> = ({ onSubmit, isLoading, initialContent = "" }) => {
    const [role, setRole] = useState("Software Engineer");
    const [level, setLevel] = useState("Mid-Senior");
    const [content, setContent] = useState(initialContent);
    const [showSmartBuilder, setShowSmartBuilder] = useState(false);
    const [additionalInfo, setAdditionalInfo] = useState({
        companyName: "",
        location: "",
        salaryRange: "",
        benefits: "",
        teamSize: "",
    });

    useEffect(() => {
        if (initialContent) setContent(initialContent);
    }, [initialContent]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (content.trim()) {
            onSubmit(role, level, content, showSmartBuilder ? additionalInfo : undefined);
        }
    };

    return (
        <Card className="w-full shadow-md border-slate-200 dark:border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                    <CardTitle>Analyze Job Description</CardTitle>
                    <CardDescription>
                        Paste your JD or use the Smart Builder.
                    </CardDescription>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    className="h-8"
                    onClick={() => setShowSmartBuilder(!showSmartBuilder)}
                >
                    {showSmartBuilder ? "Use Simple Paste" : "Smart Builder"}
                </Button>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="role">Role Type</Label>
                            <Select value={role} onValueChange={setRole}>
                                <SelectTrigger id="role">
                                    <SelectValue placeholder="Select role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Software Engineer">Software Engineer</SelectItem>
                                    <SelectItem value="Product Manager">Product Manager</SelectItem>
                                    <SelectItem value="Data Scientist">Data Scientist</SelectItem>
                                    <SelectItem value="Designer">Designer</SelectItem>
                                    <SelectItem value="Marketing">Marketing</SelectItem>
                                    <SelectItem value="Sales">Sales</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="level">Level</Label>
                            <Select value={level} onValueChange={setLevel}>
                                <SelectTrigger id="level">
                                    <SelectValue placeholder="Select level" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Entry Level">Entry Level</SelectItem>
                                    <SelectItem value="Junior">Junior</SelectItem>
                                    <SelectItem value="Mid-Level">Mid-Level</SelectItem>
                                    <SelectItem value="Mid-Senior">Mid-Senior</SelectItem>
                                    <SelectItem value="Senior">Senior</SelectItem>
                                    <SelectItem value="Lead">Lead</SelectItem>
                                    <SelectItem value="Director/VP">Director/VP</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {showSmartBuilder && (
                        <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-2">
                            <div className="space-y-2">
                                <Label htmlFor="companyName">Company Name</Label>
                                <Input
                                    id="companyName"
                                    placeholder="HireFlow Ai"
                                    value={additionalInfo.companyName}
                                    onChange={(e) => setAdditionalInfo({ ...additionalInfo, companyName: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    placeholder="New York, NY"
                                    value={additionalInfo.location}
                                    onChange={(e) => setAdditionalInfo({ ...additionalInfo, location: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="salaryRange">Salary Range</Label>
                                <Input
                                    id="salaryRange"
                                    placeholder="$100k - $150k"
                                    value={additionalInfo.salaryRange}
                                    onChange={(e) => setAdditionalInfo({ ...additionalInfo, salaryRange: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="teamSize">Team Size</Label>
                                <Input
                                    id="teamSize"
                                    placeholder="10-50"
                                    value={additionalInfo.teamSize}
                                    onChange={(e) => setAdditionalInfo({ ...additionalInfo, teamSize: e.target.value })}
                                />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <Label htmlFor="benefits">Benefits (comma separated)</Label>
                                <Input
                                    id="benefits"
                                    placeholder="Remote, Health Insurance, 401k"
                                    value={additionalInfo.benefits}
                                    onChange={(e) => setAdditionalInfo({ ...additionalInfo, benefits: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="jd">Job Description</Label>
                        <Textarea
                            id="jd"
                            placeholder="Paste the full job description here..."
                            className="min-h-[200px]"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        />
                    </div>

                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading || !content.trim()}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            "Analyze & Optimize"
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};
