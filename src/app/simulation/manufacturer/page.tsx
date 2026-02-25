'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, DatabaseZap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

import { VerifiedInventory, MfgBatch } from '@/components/simulation/manufacturer/VerifiedInventory';
import { ProcessingMachine } from '@/components/simulation/manufacturer/ProcessingMachine';
import { SmartLabeler } from '@/components/simulation/manufacturer/SmartLabeler';

const SIMULATED_BATCHES: MfgBatch[] = [
    { id: 'ASH-001', crop: 'Ashwagandha Matrix', origin: 'Satara Farm Node', status: 'QA_PASSED' },
    { id: 'TUL-882', crop: 'Tulsi Leaves Grade A', origin: 'Pune Agritech', status: 'QA_PASSED' },
    { id: 'BAD-099', crop: 'Neem Extract', origin: 'Unknown Source', status: 'REJECTED' }, // For Tamper Demo
];

export default function ManufacturerSimulation() {
    const router = useRouter();

    const [batches, setBatches] = useState<MfgBatch[]>(SIMULATED_BATCHES);
    const [activeBatchId, setActiveBatchId] = useState<string | null>(null);

    // States to control flow across components
    const [processingComplete, setProcessingComplete] = useState(false);
    const [isAttackScenario, setIsAttackScenario] = useState(false);

    // UI Shake State
    const [shake, setShake] = useState(false);

    const activeBatch = batches.find(b => b.id === activeBatchId) || null;

    const handleSelectBatch = (id: string) => {
        setActiveBatchId(id);
        setProcessingComplete(false); // Reset timeline when selecting new batch
    };

    const handleProcessComplete = () => {
        setProcessingComplete(true);
        // Mark global batch state
        setBatches(prev => prev.map(b => b.id === activeBatchId ? { ...b, status: 'MANUFACTURED' } : b));
    };

    const handleBlockchainError = () => {
        // Trigger screen shake for drama
        setShake(true);
        setTimeout(() => setShake(false), 500); // Stop shaking after 500ms
    };

    return (
        <motion.div
            animate={shake ? { x: [-10, 10, -10, 10, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen relative bg-slate-950 flex flex-col items-center justify-center p-6 gap-6 font-sans overflow-hidden selection:bg-tech/30 selection:text-white"
        >

            {/* Background Decor - Industrial Theme */}
            <div className="absolute top-0 right-0 w-2/3 h-full bg-linear-to-b from-slate-900 via-slate-900 to-black pointer-events-none z-0" />
            <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-turmeric/5 blur-[150px] rounded-full pointer-events-none z-0" />
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-tech/5 blur-[120px] rounded-full pointer-events-none z-0" />

            {/* Hero Header Area */}
            <div className="w-full max-w-[1700px] flex justify-between items-end z-20 mb-2">
                <div className="flex flex-col gap-4">
                    <button
                        onClick={() => router.push('/')}
                        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors font-mono text-sm tracking-widest group w-fit"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        SYSTEM ROOT
                    </button>

                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-widest flex items-center gap-3">
                            MANUFACTURING & SERIALIZATION NODE
                        </h1>
                        <p className="font-mono text-turmeric/80 text-sm mt-2 flex items-center gap-2">
                            <DatabaseZap className="w-4 h-4" /> LEDGER SYNC: ACTIVE (PEER2.ORG3)
                        </p>
                    </div>
                </div>

                {/* God Mode Toggle - Tamper Test */}
                <div className="flex items-center gap-4 bg-slate-900/80 p-3 rounded-2xl border border-white/10 backdrop-blur-md">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-white/50">SCENARIO:</span>
                        <span className={`text-xs font-mono font-bold ${isAttackScenario ? 'text-red-400' : 'text-turmeric'}`}>
                            {isAttackScenario ? 'SUPPLY CHAIN ATTACK' : 'STANDARD PRODUCTION'}
                        </span>
                    </div>

                    <button
                        onClick={() => {
                            setIsAttackScenario(!isAttackScenario);
                            setActiveBatchId(null); // Deselect to force user to click the bad batch
                        }}
                        className={`relative w-16 h-8 rounded-full transition-colors duration-300 border shrink-0 ${isAttackScenario ? 'bg-red-950/50 border-red-500/50' : 'bg-turmeric/20 border-turmeric/50'}`}
                    >
                        <motion.div
                            className={`absolute top-1 w-6 h-6 rounded-full shadow-[0_0_10px] ${isAttackScenario ? 'bg-red-500 shadow-red-500/50' : 'bg-turmeric shadow-turmeric/50'}`}
                            animate={{ left: isAttackScenario ? '36px' : '4px' }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                    </button>
                </div>
            </div>

            {/* Main Container - The Assembly Line */}
            <div className="w-full max-w-[1700px] flex-1 min-h-[750px] relative z-10 flex flex-col">

                {/* Instruction Banner if Attack Mode is ON */}
                <AnimatePresence>
                    {isAttackScenario && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -20, height: 0 }}
                            className="w-full bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-2xl mb-6 font-mono text-sm flex items-center justify-between"
                        >
                            <span>⚠️ <strong>ATTACK SIMULATION:</strong> A rejected raw material (BAD-099) has been forcefully injected into the physical inventory. Try processing it.</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* 3-Column Layout */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 relative">

                    {/* Stage 1: Intake Queue */}
                    <div className="lg:col-span-3 h-full">
                        <VerifiedInventory
                            batches={batches}
                            activeBatchId={activeBatchId}
                            onSelectBatch={handleSelectBatch}
                        />
                    </div>

                    {/* Stage 2: IoT Processing Machine */}
                    <div className="lg:col-span-6 h-full relative">
                        <ProcessingMachine
                            activeBatch={activeBatch}
                            onProcessComplete={handleProcessComplete}
                            onBlockchainError={handleBlockchainError}
                            isAttackScenario={isAttackScenario}
                        />

                        {/* Decorative connecting pipelines */}
                        <div className="hidden lg:block absolute top-1/2 -left-8 w-8 h-2 bg-slate-800 border-y border-slate-700 shadow-inner -translate-y-1/2 -z-10" />
                        <div className="hidden lg:block absolute top-1/2 -right-8 w-8 h-2 bg-slate-800 border-y border-slate-700 shadow-inner -translate-y-1/2 -z-10" />
                    </div>

                    {/* Stage 3: Output Serialization */}
                    <div className="lg:col-span-3 h-full">
                        <SmartLabeler
                            activeBatch={activeBatch}
                            processingComplete={processingComplete}
                        />
                    </div>

                </div>
            </div>

        </motion.div>
    );
}
