import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

interface TrustScoreGaugeProps {
    isAuthentic: boolean;
}

export function TrustScoreGauge({ isAuthentic }: TrustScoreGaugeProps) {
    const score = isAuthentic ? 100 : 0;

    // Circumference of a circle with r=54 is 2πr ≈ 339.3
    const circumference = 339.3;
    const strokeDashoffset = isAuthentic ? 0 : circumference; // 100% full or 0% full

    return (
        <div className={`mt-12 mb-8 bg-white rounded-[2rem] p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border 
      ${isAuthentic ? 'border-sage/20' : 'border-red-200 bg-red-50/30'}`}
        >
            <div className="flex flex-col items-center mb-8">
                <h3 className={`text-sm font-bold tracking-widest uppercase mb-1 ${isAuthentic ? 'text-forest-900' : 'text-red-700'}`}>
                    Supply Chain Integrity
                </h3>
                <p className="text-xs text-slate-500">Real-time ledger analysis</p>
            </div>

            <div className="relative flex justify-center items-center mb-10">
                {/* Background Circle */}
                <svg className="w-36 h-36 transform -rotate-90">
                    <circle
                        cx="72"
                        cy="72"
                        r="54"
                        stroke="currentColor"
                        strokeWidth="10"
                        fill="transparent"
                        className="text-slate-100"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="72"
                        cy="72"
                        r="54"
                        stroke="currentColor"
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className={isAuthentic ? 'text-sage drop-shadow-[0_0_12px_rgba(106,139,118,0.4)]' : 'text-red-500'}
                        strokeLinecap="round"
                    />
                </svg>

                {/* Center Text */}
                <div className="absolute flex flex-col items-center justify-center">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className={`text-4xl font-bold font-outfit ${isAuthentic ? 'text-forest-900' : 'text-red-600'}`}
                    >
                        {score}%
                    </motion.span>
                </div>
            </div>

            {/* Breakdown List */}
            <div className="space-y-4">

                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 font-medium">Blockchain Verified</span>
                    {isAuthentic ? (
                        <span className="flex items-center gap-1.5 text-sage font-bold"><ShieldCheck className="w-4 h-4" /> YES</span>
                    ) : (
                        <span className="flex items-center gap-1.5 text-red-500 font-bold"><ShieldAlert className="w-4 h-4" /> NO</span>
                    )}
                </div>

                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 font-medium">Geo-Fence Match</span>
                    {isAuthentic ? (
                        <span className="font-mono text-forest-900 font-bold">100%</span>
                    ) : (
                        <span className="font-mono text-red-500 font-bold">0%</span>
                    )}
                </div>

                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 font-medium">Lab Result Status</span>
                    {isAuthentic ? (
                        <span className="font-mono text-forest-900 font-bold">QA_PASSED</span>
                    ) : (
                        <span className="font-mono text-red-500 font-bold">QA_FAILED</span>
                    )}
                </div>

            </div>

        </div>
    );
}
