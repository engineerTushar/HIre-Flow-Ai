import React from "react";
import { cn } from "@/lib/utils";

interface ScoreGaugeProps {
    score: number;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
    const radius = 45; // Radius of the circle
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    let colorClass = "text-red-500";
    if (score > 70) colorClass = "text-green-500";
    else if (score > 40) colorClass = "text-amber-500";

    return (
        <div className="relative flex items-center justify-center w-32 h-32">
            {/* Background Circle */}
            <svg className="absolute w-full h-full transform -rotate-90">
                <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-muted"
                />
                {/* Progress Circle */}
                <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className={cn("transition-all duration-1000 ease-out", colorClass)}
                />
            </svg>
            {/* Score Text */}
            <div className="text-3xl font-bold">{score}</div>
        </div>
    );
};
