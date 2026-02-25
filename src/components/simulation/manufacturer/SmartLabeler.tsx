'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, ArrowRight, Printer, CheckCircle, ExternalLink, Settings } from 'lucide-react';
import { MfgBatch } from './VerifiedInventory';

interface SmartLabelerProps {
    activeBatch: MfgBatch | null;
    processingComplete: boolean;
}

export function SmartLabeler({ activeBatch, processingComplete }: SmartLabelerProps) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isLabeled, setIsLabeled] = useState(false);
    const [serialNumber, setSerialNumber] = useState('');

    // Reset state
    useEffect(() => {
        setIsGenerating(false);
        setIsLabeled(false);
        setSerialNumber('');
    }, [activeBatch]);

    const handleGenerateLabel = () => {
        setIsGenerating(true);

        // Simulate generation delay
        setTimeout(() => {
            const sn = `SKU-${Math.floor(Math.random() * 90 + 10)}-${Math.floor(Math.random() * 9000 + 1000)}`;
            setSerialNumber(sn);
            setIsLabeled(true);
            setIsGenerating(false);
        }, 2500);
    };

    return (
        <div className="bg-slate-900/40 backdrop-blur-xl border border-tech/20 rounded-3xl p-6 flex flex-col h-full shadow-[0_0_40px_rgba(100,204,197,0.02)]">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-3 mb-6">
                <Printer className="w-5 h-5 text-turmeric" />
                SMART SERIALIZATION
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center relative">

                {!processingComplete ? (
                    <div className="text-center text-slate-500 font-mono">
                        <QrCode className="w-16 h-16 mx-auto mb-4 opacity-20" />
                        <p>AWAITING PRODUCT FROM PROCESSING UNIT</p>
                    </div>
                ) : (
                    <div className="w-full flex flex-col items-center">

                        {/* 3D Bottle Representation */}
                        <div className="w-40 h-64 relative mb-8 perspective-1000">
                            <motion.div
                                className="w-full h-full bg-linear-to-b from-slate-200 to-slate-400 rounded-3xl shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.3),_inset_10px_10px_20px_rgba(255,255,255,0.8)] border border-slate-300 relative flex flex-col items-center overflow-hidden"
                                animate={isLabeled ? { rotateY: 360 } : {}}
                                transition={{ duration: 1.5, ease: "easeInOut" }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {/* Cap */}
                                <div className="w-24 h-8 bg-forest-800 rounded-t-xl absolute -top-1 shadow-inner z-20"></div>
                                <div className="w-24 h-4 bg-forest-900 rounded-b absolute top-7 z-20"></div>

                                {/* The Label */}
                                <div className="w-full h-32 bg-forest-900 absolute top-20 flex flex-col items-center justify-center border-y-4 border-turmeric shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] overflow-hidden">
                                    {isLabeled ? (
                                        <motion.div
                                            initial={{ x: -100, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            className="bg-white p-2 rounded flex flex-col items-center shadow-lg"
                                        >
                                            <QrCode className="w-12 h-12 text-slate-900" />
                                            <span className="text-[6px] font-mono text-slate-900 font-bold mt-1 tracking-tighter">{serialNumber}</span>
                                        </motion.div>
                                    ) : (
                                        <span className="text-white/20 font-mono text-xs rotate-90 tracking-widest absolute right-2">AWAITING PRINT</span>
                                    )}
                                    <span className="text-turmeric text-[8px] font-bold tracking-widest mt-2 px-4 text-center">{activeBatch?.crop.toUpperCase()}</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Action Buttons & Status */}
                        <AnimatePresence mode="wait">
                            {!isLabeled ? (
                                <motion.button
                                    key="btn"
                                    onClick={handleGenerateLabel}
                                    disabled={isGenerating}
                                    className="w-full py-4 bg-turmeric/10 hover:bg-turmeric/20 text-turmeric font-bold font-mono border border-turmeric/30 hover:border-turmeric rounded-xl transition-all shadow-[0_0_20px_rgba(229,165,0,0.1)] hover:shadow-[0_0_30px_rgba(229,165,0,0.3)] disabled:opacity-50 flex justify-center items-center"
                                >
                                    {isGenerating ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}><Settings className="w-5 h-5" /></motion.div> : "GENERATE DIGITAL PASSPORT"}
                                </motion.button>
                            ) : (
                                <motion.div
                                    key="status"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="w-full flex flex-col gap-3"
                                >
                                    <div className="flex items-center justify-center gap-2 text-green-400 font-mono font-bold bg-green-950/30 p-3 rounded-xl border border-green-500/30">
                                        <CheckCircle className="w-5 h-5" />
                                        SERIALIZATION COMPLETE
                                    </div>

                                    <div className="bg-slate-800/80 p-4 rounded-xl border border-white/5 flex flex-col gap-1 items-center">
                                        <span className="text-xs text-slate-400 font-mono tracking-widest">UNIQUE_IDENTIFIER</span>
                                        <span className="text-lg text-white font-mono font-bold tracking-widest">{serialNumber}</span>
                                    </div>

                                    <button
                                        onClick={() => window.location.href = '/simulation/consumer'}
                                        className="flex items-center justify-center gap-2 text-tech bg-tech/10 hover:bg-tech/20 p-3 rounded-xl border border-tech/30 transition-colors font-mono text-xs w-full mt-2"
                                    >
                                        <ExternalLink className="w-4 h-4" /> TEST CONSUMER VERIFICATION
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>
                )}

            </div>
        </div>
    );
}
