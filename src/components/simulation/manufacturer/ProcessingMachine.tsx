'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Droplets, Pill, AlertTriangle, Workflow } from 'lucide-react';
import { MfgBatch } from './VerifiedInventory';

type MachineState = 'IDLE' | 'PROCESSING' | 'ERROR' | 'COMPLETE';

interface ProcessingMachineProps {
    activeBatch: MfgBatch | null;
    onProcessComplete: () => void;
    onBlockchainError: () => void;
    isAttackScenario: boolean;
}

export function ProcessingMachine({ activeBatch, onProcessComplete, onBlockchainError, isAttackScenario }: ProcessingMachineProps) {
    const [state, setState] = useState<MachineState>('IDLE');
    const [progressStep, setProgressStep] = useState(0); // 0: Idle, 1: Milling, 2: Blending, 3: Encapsulation
    const [logs, setLogs] = useState<string[]>([]);

    // Reset when a new batch is selected
    useEffect(() => {
        if (activeBatch) {
            if (activeBatch.status === 'MANUFACTURED') {
                setState('COMPLETE');
            } else {
                setState('IDLE');
                setProgressStep(0);
                setLogs([]);
            }
        } else {
            setState('IDLE');
            setProgressStep(0);
            setLogs([]);
        }
    }, [activeBatch]);

    const addLog = (msg: string) => {
        setLogs(prev => [...prev, `[IOT] ${msg}`]);
    };

    const handleStartProcessing = () => {
        if (!activeBatch) return;

        // IMMEDIATE BLOCKCHAIN REJECTION IF TAMPERED
        if (isAttackScenario && activeBatch.status === 'REJECTED') {
            setState('ERROR');
            onBlockchainError();
            return;
        }

        // Normal processing flow
        setState('PROCESSING');
        setProgressStep(1);
        addLog(`Machine Intake #4 started. Target: ${activeBatch.id}`);

        setTimeout(() => {
            setProgressStep(2);
            addLog(`Temp: 24°C | Compound blending initialized and stabilized.`);

            setTimeout(() => {
                setProgressStep(3);
                addLog(`Encapsulation matrix sealed. Quality visual check passed.`);

                setTimeout(() => {
                    setState('COMPLETE');
                    addLog(`Sequence finished. Awaiting Digital Passport.`);
                    onProcessComplete();
                }, 2000);
            }, 2000);
        }, 2000);
    };

    if (!activeBatch) {
        return (
            <div className="h-full bg-slate-900/40 backdrop-blur-xl border border-tech/20 rounded-3xl p-6 flex items-center justify-center shadow-[0_0_40px_rgba(100,204,197,0.02)]">
                <div className="text-center text-slate-500 font-mono">
                    <Workflow className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p>AWAITING INTAKE FROM VERIFIED INVENTORY</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`h-full bg-slate-900/40 backdrop-blur-xl border rounded-3xl p-6 flex flex-col relative shadow-[0_0_40px_rgba(100,204,197,0.02)] overflow-hidden transition-colors duration-500
       ${state === 'ERROR' ? 'border-red-500/50 bg-red-950/20' : 'border-tech/20'}`}
        >
            {/* State header */}
            <h2 className="text-xl font-bold font-mono text-white flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <Settings className={`w-5 h-5 ${state === 'PROCESSING' ? 'text-tech animate-spin' : state === 'ERROR' ? 'text-red-500' : 'text-tech'}`} />
                    PROCESSING UNIT 4
                </div>
                <span className="px-3 py-1 bg-black/40 rounded-lg text-xs tracking-widest text-tech/60 border border-white/5">
                    LOAD: {activeBatch.id}
                </span>
            </h2>

            {/* Central Machine Visualization */}
            <div className="flex-1 flex flex-col items-center justify-center mb-8">
                <AnimatePresence mode="wait">

                    {(state === 'IDLE' || state === 'PROCESSING') && (
                        <motion.div
                            key="machine"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="w-full max-w-md relative"
                        >
                            {/* The 3 Steps */}
                            <div className="flex justify-between items-center relative z-10">
                                <StepIcon icon={<Settings />} active={progressStep >= 1} processing={progressStep === 1} label="Milling" />
                                <div className={`flex-1 h-1 mx-2 rounded-full transition-colors duration-1000 ${progressStep >= 2 ? 'bg-tech shadow-[0_0_10px_#64CCC5]' : 'bg-slate-800'}`} />
                                <StepIcon icon={<Droplets />} active={progressStep >= 2} processing={progressStep === 2} label="Blending" />
                                <div className={`flex-1 h-1 mx-2 rounded-full transition-colors duration-1000 ${progressStep >= 3 ? 'bg-tech shadow-[0_0_10px_#64CCC5]' : 'bg-slate-800'}`} />
                                <StepIcon icon={<Pill />} active={progressStep >= 3} processing={progressStep === 3} label="Packaging" />
                            </div>

                            {/* The Machine Base */}
                            <div className="mt-8 h-32 bg-slate-800/80 rounded-2xl border border-slate-700 shadow-inner flex flex-col items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/20 pointer-events-none" />

                                {state === 'IDLE' ? (
                                    <button
                                        onClick={handleStartProcessing}
                                        className={`relative z-10 px-8 py-3 rounded-xl font-bold font-mono tracking-wider transition-all border 
                                            ${isAttackScenario && activeBatch.status === 'REJECTED'
                                                ? 'bg-red-500/20 text-red-500 border-red-500/50 hover:bg-red-500/30'
                                                : 'bg-tech/20 text-tech border-tech/50 hover:bg-tech/30 hover:shadow-[0_0_20px_rgba(100,204,197,0.3)]'
                                            }`}
                                    >
                                        {isAttackScenario && activeBatch.status === 'REJECTED' ? '⚠️ INITIALIZE [TAMPERED]' : 'START PRODUCTION RUN'}
                                    </button>
                                ) : (
                                    <div className="flex flex-col items-center">
                                        <div className="w-48 h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                                            <motion.div
                                                className="h-full bg-tech shadow-[0_0_10px_#64CCC5]"
                                                initial={{ width: "0%" }}
                                                animate={{ width: progressStep === 1 ? "33%" : progressStep === 2 ? "66%" : "100%" }}
                                                transition={{ duration: 1.5 }}
                                            />
                                        </div>
                                        <span className="mt-3 text-xs font-mono text-tech animate-pulse tracking-widest">SYSTEM ENGAGED</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {state === 'ERROR' && (
                        <motion.div
                            key="error"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center justify-center text-center p-6 bg-red-950/50 border border-red-500/50 rounded-2xl w-full max-w-md"
                        >
                            <AlertTriangle className="w-16 h-16 text-red-500 animate-pulse mb-4" />
                            <h3 className="text-xl font-bold font-mono text-red-500 tracking-widest mb-2">BLOCKCHAIN REJECTION</h3>
                            <p className="text-sm text-red-300 font-mono mb-6">Asset {activeBatch.id} carries a 'QA_FAILED' state constraint. IoT Machine Interlock engaged. Processing completely blocked.</p>
                            <button
                                onClick={() => setState('IDLE')}
                                className="px-6 py-2 bg-slate-900 text-slate-300 font-mono text-sm border border-slate-700 rounded-lg hover:text-white transition-colors"
                            >
                                Acknowledge & Reset
                            </button>
                        </motion.div>
                    )}

                    {state === 'COMPLETE' && (
                        <motion.div
                            key="complete"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center justify-center text-center p-6 bg-green-950/20 border border-green-500/30 rounded-2xl w-full max-w-md"
                        >
                            <Pill className="w-16 h-16 text-green-500 mb-4" />
                            <h3 className="text-xl font-bold font-mono text-green-400 tracking-widest mb-2">BATCH MANUFACTURED</h3>
                            <p className="text-sm text-green-200/60 font-mono">Product ready for Serialization and Labeling.</p>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>

            {/* IoT Log Stream */}
            <div className="h-32 bg-[#020617] rounded-xl border border-tech/20 p-3 font-mono text-xs overflow-y-auto flex flex-col justify-end shadow-inner custom-scrollbar relative">
                <div className="absolute top-0 right-0 p-2 text-[10px] text-tech/30 tracking-widest pointer-events-none">LOCAL_IOT_BUS</div>
                {logs.map((log, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-tech/80 py-0.5"
                    >
                        <span className="text-slate-500 mr-2">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                        {log}
                    </motion.div>
                ))}
                {logs.length === 0 && <div className="text-slate-600 italic px-2">Awaiting telemetry...</div>}
            </div>
        </div>
    );
}

// Sub-component for progress steps
function StepIcon({ icon, active, processing, label }: { icon: React.ReactNode, active: boolean, processing: boolean, label: string }) {
    return (
        <div className="flex flex-col items-center gap-2 relative">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-500
        ${active ? 'bg-tech/20 border-tech text-tech shadow-[0_0_20px_rgba(100,204,197,0.3)]' : 'bg-slate-900 border-slate-700 text-slate-600'}
        ${processing ? 'animate-pulse' : ''}
      `}>
                {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
            </div>
            <span className={`text-[10px] font-mono tracking-widest absolute -bottom-6 whitespace-nowrap ${active ? 'text-tech' : 'text-slate-500'}`}>
                {label}
            </span>
        </div>
    );
}
