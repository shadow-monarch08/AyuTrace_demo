'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanLine, FileCheck, BrainCircuit, Activity, AlertTriangle, Cpu, ShieldCheck } from 'lucide-react';
import { LabSample } from './IncomingQueue';

type AnalyzerState = 'IDLE' | 'UPLOADED' | 'SCANNING' | 'EXTRACTED' | 'VALIDATING' | 'RESULT';

interface ExtractedData {
    moisture: number; // %
    lead: number; // ppm
    aflatoxin: boolean; // true = detected
}

interface AnalyzerProps {
    activeSample: LabSample | null;
    onAnalysisStart: () => void;
    onAnalysisComplete: (result: 'PASS' | 'FAIL', data: ExtractedData) => void;
    forceFailScenario: boolean;
    setForceFailScenario: (val: boolean) => void;
}

export function Analyzer({ activeSample, onAnalysisStart, onAnalysisComplete, forceFailScenario, setForceFailScenario }: AnalyzerProps) {
    const [state, setState] = useState<AnalyzerState>('IDLE');
    const [data, setData] = useState<ExtractedData | null>(null);

    // Reset state when active sample changes
    useEffect(() => {
        if (activeSample) {
            if (activeSample.status === 'PENDING') {
                setState('IDLE');
                setData(null);
            } else if (activeSample.status === 'REJECTED' || activeSample.status === 'VALIDATED') {
                setState('RESULT');
            }
        } else {
            setState('IDLE');
            setData(null);
        }
    }, [activeSample]);

    const handleSimulateScan = () => {
        if (!activeSample) return;
        onAnalysisStart();
        setState('UPLOADED');

        setTimeout(() => {
            setState('SCANNING');

            setTimeout(() => {
                // Generate mock data based on Scenario Toggle
                const mockData: ExtractedData = forceFailScenario
                    ? { moisture: 14.2, lead: 0.08, aflatoxin: true } // Fails rules
                    : { moisture: 8.5, lead: 0.02, aflatoxin: false }; // Passes rules

                setData(mockData);
                setState('EXTRACTED');
            }, 3000); // 3 seconds scan
        }, 800);
    };

    const handleRunValidation = () => {
        if (!data) return;
        setState('VALIDATING');

        setTimeout(() => {
            // Rule Evaluation
            const isMoistureValid = data.moisture < 12;
            const isLeadValid = data.lead < 0.05;
            const isAflatoxinValid = !data.aflatoxin;

            const isPass = isMoistureValid && isLeadValid && isAflatoxinValid;

            setState('RESULT');
            onAnalysisComplete(isPass ? 'PASS' : 'FAIL', data);
        }, 2500); // Smart contract simulation time
    };

    if (!activeSample) {
        return (
            <div className="h-full bg-slate-900/40 backdrop-blur-xl border border-tech/20 rounded-3xl p-6 flex items-center justify-center shadow-[0_0_40px_rgba(100,204,197,0.02)]">
                <div className="text-center text-slate-500 font-mono">
                    <BrainCircuit className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p>SELECT A SAMPLE FROM QUEUE TO INITIALIZE AI ANALYZER</p>
                </div>
            </div>
        );
    }

    // --- Render based on State ---
    return (
        <div className="h-full bg-slate-900/40 backdrop-blur-xl border border-tech/20 rounded-3xl p-6 flex flex-col relative shadow-[0_0_40px_rgba(100,204,197,0.02)] overflow-hidden">

            {/* God Mode Toggle */}
            <div className="absolute top-6 right-6 z-20 flex items-center gap-3 bg-slate-900/80 p-2 rounded-xl border border-white/5 backdrop-blur-md">
                <span className="text-[10px] font-mono font-bold tracking-widest text-white/50">FORCE AI RESULT:</span>
                <div className="flex gap-1 bg-black/40 p-1 rounded-lg">
                    <button
                        onClick={() => setForceFailScenario(false)}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${!forceFailScenario ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'text-slate-500 hover:text-white'}`}
                    >PASS</button>
                    <button
                        onClick={() => setForceFailScenario(true)}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${forceFailScenario ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'text-slate-500 hover:text-white'}`}
                    >FAIL</button>
                </div>
            </div>

            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-3 mb-6">
                <BrainCircuit className="w-5 h-5 text-tech" />
                NMPB AI ANALYZER
                <span className="ml-2 px-2 py-0.5 rounded-full bg-tech/10 text-tech text-[10px] border border-tech/30">ACTIVE: {activeSample.id}</span>
            </h2>

            <div className="flex-1 flex flex-col relative">

                <AnimatePresence mode="wait">
                    {/* STATE 1: IDLE / UPLOAD */}
                    {(state === 'IDLE' || state === 'UPLOADED') && (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-tech/50 rounded-2xl bg-slate-800/20 transition-colors w-full p-8"
                        >
                            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-xl">
                                <FileCheck className="w-10 h-10 text-tech/50" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Drop Physical Report PDF Here</h3>
                            <p className="text-sm text-slate-500 mb-8 max-w-xs text-center">AI Optical Character Recognition will extract vital compounds for Smart Contract validation.</p>

                            <button
                                onClick={handleSimulateScan}
                                className="px-8 py-4 bg-tech/10 text-tech font-bold font-mono rounded-xl border border-tech/30 hover:bg-tech/20 hover:shadow-[0_0_20px_rgba(100,204,197,0.3)] transition-all flex items-center gap-2"
                            >
                                <ScanLine className="w-5 h-5" /> SIMULATE AI SCAN
                            </button>
                        </motion.div>
                    )}

                    {/* STATE 2: SCANNING ANIMATION */}
                    {state === 'SCANNING' && (
                        <motion.div
                            key="scanning"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex-1 border border-tech/30 rounded-2xl bg-slate-900/80 relative overflow-hidden flex flex-col items-center justify-center p-8"
                        >
                            {/* The Laser */}
                            <motion.div
                                initial={{ top: '0%' }}
                                animate={{ top: '100%' }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                                className="absolute left-0 w-full h-1 bg-tech shadow-[0_0_20px_#64CCC5,0_0_40px_#64CCC5] z-10"
                            />

                            {/* Mock Document Silhouette */}
                            <div className="w-48 h-64 bg-slate-800/50 rounded-lg p-4 flex flex-col gap-3 relative z-0 border border-slate-700">
                                <div className="w-full h-4 bg-slate-700 rounded mr-8" />
                                <div className="w-3/4 h-3 bg-slate-700/50 rounded" />
                                <div className="w-5/6 h-3 bg-slate-700/50 rounded mt-4" />
                                <div className="w-2/3 h-3 bg-slate-700/50 rounded" />
                                <div className="mt-8 grid grid-cols-2 gap-2">
                                    <div className="h-6 bg-slate-700/30 rounded" />
                                    <div className="h-6 bg-slate-700/30 rounded" />
                                    <div className="h-6 bg-slate-700/30 rounded" />
                                    <div className="h-6 bg-slate-700/30 rounded" />
                                </div>
                            </div>

                            <div className="mt-8 flex items-center gap-3 text-tech font-mono font-bold animate-pulse">
                                <Activity className="w-5 h-5" />
                                OPTICAL CHARACTER RECOGNITION...
                            </div>
                        </motion.div>
                    )}

                    {/* STATE 3: EXTRACTED DATA & VALIDATION */}
                    {(state === 'EXTRACTED' || state === 'VALIDATING' || state === 'RESULT') && data && (
                        <motion.div
                            key="data"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex-1 flex flex-col h-full"
                        >
                            <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-6 mb-6">
                                <h3 className="text-sm font-mono font-bold text-slate-400 mb-6 flex items-center gap-2">
                                    <Cpu className="w-4 h-4" /> EXTRACTED PARAMETERS
                                </h3>

                                <div className="space-y-4">
                                    {/* Parameter 1 */}
                                    <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-white/5">
                                        <span className="font-mono text-slate-300">Moisture Content</span>
                                        <span className={`font-mono font-bold text-lg ${state === 'RESULT' ? (data.moisture < 12 ? 'text-green-400' : 'text-red-400') : 'text-white'}`}>{data.moisture}%</span>
                                    </div>
                                    {/* Parameter 2 */}
                                    <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-white/5">
                                        <span className="font-mono text-slate-300">Heavy Metals (Lead)</span>
                                        <span className={`font-mono font-bold text-lg ${state === 'RESULT' ? (data.lead < 0.05 ? 'text-green-400' : 'text-red-400') : 'text-white'}`}>{data.lead} ppm</span>
                                    </div>
                                    {/* Parameter 3 */}
                                    <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-white/5">
                                        <span className="font-mono text-slate-300">Aflatoxin Detection</span>
                                        <span className={`font-mono font-bold text-lg ${state === 'RESULT' ? (!data.aflatoxin ? 'text-green-400' : 'text-red-400') : 'text-white'}`}>{data.aflatoxin ? 'DETECTED' : 'NEGATIVE'}</span>
                                    </div>
                                </div>
                            </div>

                            {state === 'EXTRACTED' && (
                                <button
                                    onClick={handleRunValidation}
                                    className="w-full py-5 bg-tech/10 text-tech font-bold font-mono text-lg rounded-xl border border-tech/30 hover:bg-tech hover:text-slate-900 transition-all shadow-[0_0_20px_rgba(100,204,197,0.1)] hover:shadow-[0_0_30px_rgba(100,204,197,0.4)] mt-auto"
                                >
                                    RUN SMART CONTRACT VALIDATION
                                </button>
                            )}

                            {state === 'VALIDATING' && (
                                <div className="mt-auto flex flex-col items-center justify-center p-6 bg-slate-800/50 rounded-xl border border-white/10 flex-1">
                                    <Activity className="w-8 h-8 text-tech animate-spin mb-4" />
                                    <span className="font-mono font-bold text-tech animate-pulse">CRYPTOGRAPHIC CONSENSUS IN PROGRESS...</span>
                                </div>
                            )}

                            {state === 'RESULT' && (
                                <motion.div
                                    initial={{ scale: 2, opacity: 0, rotate: -5 }}
                                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                    className={`mt-auto flex flex-col items-center justify-center p-6 rounded-xl border-2 flex-1 ${(data.moisture < 12 && data.lead < 0.05 && !data.aflatoxin)
                                            ? 'bg-green-500/10 border-green-500 text-green-400'
                                            : 'bg-red-500/10 border-red-500 text-red-500'
                                        }`}
                                >
                                    {(data.moisture < 12 && data.lead < 0.05 && !data.aflatoxin) ? (
                                        <>
                                            <ShieldCheck className="w-12 h-12 mb-2" />
                                            <span className="font-mono font-bold text-xl tracking-widest text-[#4ade80]">QA APPROVED</span>
                                            <span className="text-xs text-[#4ade80]/80">Asset ready for Manufacturing Node</span>
                                        </>
                                    ) : (
                                        <>
                                            <AlertTriangle className="w-12 h-12 mb-2" />
                                            <span className="font-mono font-bold text-xl tracking-widest text-[#f87171]">BATCH REJECTED</span>
                                            <span className="text-xs text-[#f87171]/80">Failed NMPB Safety Standards</span>
                                        </>
                                    )}
                                </motion.div>
                            )}
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </div>
    );
}
