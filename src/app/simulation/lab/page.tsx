'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { IncomingQueue, LabSample } from '@/components/simulation/lab/IncomingQueue';
import { Analyzer } from '@/components/simulation/lab/Analyzer';
import { LabLedger, LedgerEntry } from '@/components/simulation/lab/LabLedger';

const initialSamples: LabSample[] = [
    { id: 'BATCH-402', crop: 'Ashwagandha Matrix', farmerId: 'PEER0.FARM', timestamp: '10:42 AM', status: 'PENDING' },
    { id: 'BATCH-403', crop: 'Tulsi Leaves', farmerId: 'PEER0.FARM', timestamp: '11:15 AM', status: 'PENDING' },
    { id: 'BATCH-399', crop: 'Processed Neem', farmerId: 'PEER1.FARM', timestamp: '09:05 AM', status: 'VALIDATED' },
];

export default function LabSimulation() {
    const router = useRouter();

    const [samples, setSamples] = useState<LabSample[]>(initialSamples);
    const [activeSampleId, setActiveSampleId] = useState<string | null>(null);
    const [forceFailScenario, setForceFailScenario] = useState(false);
    const [ledgerLogs, setLedgerLogs] = useState<LedgerEntry[]>([]);

    const addLog = (node: string, message: string, status: 'info' | 'success' | 'warning' | 'error' = 'info') => {
        const newLog: LedgerEntry = {
            id: Date.now() + Math.random(),
            node,
            message,
            status,
            txHash: `0x${Math.random().toString(16).slice(2, 10).toUpperCase()}`,
            timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };
        setLedgerLogs(prev => [...prev, newLog]);
    };

    useEffect(() => {
        addLog('SYSTEM', 'AyuTrace Lab Node Initialized. Connected to Channel.', 'info');
    }, []);

    const activeSample = samples.find(s => s.id === activeSampleId) || null;

    const handleSelectSample = (id: string) => {
        const sample = samples.find(s => s.id === id);
        if (sample && sample.status === 'PENDING') {
            setActiveSampleId(id);
            addLog('LAB_UI', `Selected ${id} for analysis.`, 'info');
        }
    };

    const handleAnalysisStart = () => {
        setSamples(prev => prev.map(s => s.id === activeSampleId ? { ...s, status: 'ANALYZING' } : s));
        // addLog('AI_MODULE', `Initializing OCR text extraction on ${activeSampleId}.`, 'info'); // removed for clearer ledger log
    };

    const handleAnalysisComplete = (result: 'PASS' | 'FAIL', data: any) => {
        const status = result === 'PASS' ? 'VALIDATED' : 'REJECTED';
        setSamples(prev => prev.map(s => s.id === activeSampleId ? { ...s, status } : s));

        // Log the chaincode execution with the tested metrics
        addLog('CHAINCODE', `Executing 'EvaluateLabReport' on ${activeSampleId} | Mois:${data.moisture}% Lead:${data.lead}ppm Aflat:${data.aflatoxin ? 'Pos' : 'Neg'}`, 'warning');

        setTimeout(() => {
            if (result === 'PASS') {
                addLog('AUDIT_TRAIL', `Consensus reached. ${activeSampleId} state updated to QA_CERTIFIED. Analytics appended to asset ledger.`, 'success');
            } else {
                addLog('AUDIT_TRAIL', `Threshold violation. ${activeSampleId} state forced to REJECTED. Flag raised on producer node.`, 'error');
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen relative bg-slate-950 flex flex-col items-center justify-center p-6 gap-6 font-sans overflow-hidden selection:bg-tech/30 selection:text-white">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-tech/5 blur-[120px] pointer-events-none z-0" />
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-forest-900/10 blur-[100px] pointer-events-none z-0" />

            {/* Back Button & Header */}
            <div className="w-full max-w-[1600px] flex justify-between items-center z-20">
                <button
                    onClick={() => router.push('/')}
                    className="flex items-center gap-2 text-white/50 hover:text-white transition-colors font-mono text-sm tracking-widest group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    SYSTEM ROOT
                </button>

                <div className="text-right">
                    <h1 className="text-2xl font-bold text-white tracking-widest">LABORATORY QA NODE</h1>
                    <p className="font-mono text-tech/60 text-xs mt-1">PEER1.ORG2.AYUTRACE</p>
                </div>
            </div>

            {/* Main 3-Column Layout */}
            <div className="w-full max-w-[1600px] flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 min-h-[700px]">

                {/* Left: Queue (3 cols) */}
                <div className="lg:col-span-3">
                    <IncomingQueue
                        samples={samples}
                        activeSampleId={activeSampleId}
                        onSelectSample={handleSelectSample}
                    />
                </div>

                {/* Center: Analyzer (6 cols) */}
                <div className="lg:col-span-6">
                    <Analyzer
                        activeSample={activeSample}
                        onAnalysisStart={handleAnalysisStart}
                        onAnalysisComplete={handleAnalysisComplete}
                        forceFailScenario={forceFailScenario}
                        setForceFailScenario={setForceFailScenario}
                    />
                </div>

                {/* Right: Ledger (3 cols) */}
                <div className="lg:col-span-3">
                    <LabLedger logs={ledgerLogs} />
                </div>

            </div>

        </div>
    );
}
