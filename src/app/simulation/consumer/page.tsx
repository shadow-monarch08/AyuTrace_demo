'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ArrowLeft, ShieldAlert } from 'lucide-react';

import { InteractiveJourney } from '@/components/simulation/consumer/InteractiveJourney';
import { TrustScoreGauge } from '@/components/simulation/consumer/TrustScoreGauge';

export default function ConsumerVerificationPage() {
    const router = useRouter();
    const [isAuthentic, setIsAuthentic] = useState(true);

    return (
        <div className={`min-h-screen transition-colors duration-700 font-sans selection:bg-turmeric/30 selection:text-forest-900 
      ${isAuthentic ? 'bg-[#FAFAFA]' : 'bg-slate-100'}`}
        >

            {/* Top Navigation Bar - App Style */}
            <div className={`sticky top-0 z-50 backdrop-blur-md border-b flex justify-between items-center px-4 py-3 
        ${isAuthentic ? 'bg-white/80 border-slate-200' : 'bg-red-900/90 border-red-800'}`}
            >
                <button onClick={() => router.push('/')} className={`flex items-center gap-1 text-sm font-medium transition-colors ${isAuthentic ? 'text-slate-500 hover:text-forest-900' : 'text-red-200 hover:text-white'}`}>
                    <ArrowLeft className="w-4 h-4" />
                    Exit Scanner
                </button>

                <div className={`font-outfit font-bold flex items-center gap-2 ${isAuthentic ? 'text-forest-900' : 'text-white'}`}>
                    {isAuthentic ? <ShieldCheck className="w-5 h-5 text-turmeric" /> : <ShieldAlert className="w-5 h-5 text-red-400" />}
                    AyuTrace {isAuthentic ? 'Verified' : 'Alert'}
                </div>
            </div>

            {/* Mobile-First Centered Container */}
            <main className="max-w-md mx-auto w-full min-h-screen relative pb-24">

                {/* THE FAKE TOGGLE (Demo Purpose Only) */}
                <div className="fixed top-20 right-4 md:right-8 flex items-center gap-3 bg-white p-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 z-50">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Demo Constraint</span>
                        <span className={`text-xs font-bold ${isAuthentic ? 'text-green-600' : 'text-red-600'}`}>
                            {isAuthentic ? 'Scan Authentic SKU' : 'Scan Fake SKU'}
                        </span>
                    </div>
                    <button
                        onClick={() => setIsAuthentic(!isAuthentic)}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${isAuthentic ? 'bg-green-500' : 'bg-red-500'}`}
                    >
                        <motion.div
                            className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                            animate={{ left: isAuthentic ? '2px' : '26px' }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                    </button>
                </div>

                {/* Hero Header Area */}
                <div className={`pt-12 px-6 pb-12 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] transition-colors duration-700 mx-4 mt-6 z-10 relative
            ${isAuthentic ? 'bg-white border border-slate-100' : 'bg-red-50 border border-red-200'}`}
                >

                    <AnimatePresence mode="wait">
                        {isAuthentic ? (
                            <motion.div
                                key="authentic"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                                    <ShieldCheck className="w-8 h-8 text-green-500" />
                                </div>
                                <h1 className="font-outfit text-2xl font-bold text-forest-900 mb-2">Authentic Product</h1>
                                <p className="text-sm text-slate-500 max-w-[250px] leading-relaxed">
                                    This item has been fully verified on the AyuTrace blockchain.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="fake"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 animate-pulse">
                                    <ShieldAlert className="w-8 h-8 text-red-600" />
                                </div>
                                <h1 className="font-outfit text-2xl font-bold text-red-700 mb-2">Counterfeit Warning</h1>
                                <p className="text-sm text-red-600/80 max-w-[250px] leading-relaxed font-medium">
                                    WARNING: This item's digital passport is invalid or missing. Do not consume.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Simulated Product Visual */}
                    <motion.div
                        className="mt-8 mx-auto w-48 h-48 relative perspective-1000"
                        animate={isAuthentic ? { rotateY: [0, 10, -10, 0] } : {}}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                        {/* Bottle mock */}
                        <div className="w-32 h-44 mx-auto bg-gradient-to-b from-slate-100 to-slate-300 rounded-3xl shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.1),0_20px_40px_rgba(0,0,0,0.1)] border border-white flex flex-col items-center overflow-hidden relative">
                            <div className="w-full h-8 bg-forest-900 absolute top-0 z-20 shadow-md"></div>

                            {/* Label */}
                            <div className={`w-full h-24 absolute top-12 flex flex-col items-center justify-center shadow-inner border-y-2 
                    ${isAuthentic ? 'bg-forest-800 border-turmeric text-white' : 'bg-slate-800 border-slate-600 text-slate-400'}`}
                            >
                                <span className="text-[10px] font-bold tracking-widest uppercase mb-1">Ashwagandha</span>
                                <span className="text-[8px] font-mono mix-blend-overlay">SKU-99-8877</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* The Journey Content */}
                <div className="px-4 md:px-8 mt-12 relative z-0">
                    <InteractiveJourney isAuthentic={isAuthentic} />
                    <TrustScoreGauge isAuthentic={isAuthentic} />
                </div>

            </main>
        </div>
    );
}
