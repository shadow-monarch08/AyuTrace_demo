'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Server, Network } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { LogTerminal, LogEntry } from '@/components/simulation/LogTerminal';
import { ControlPanel } from '@/components/simulation/ControlPanel';
import { PhoneSimulator, AppState } from '@/components/simulation/PhoneSimulator';

interface OfflineItem {
    id: string;
    crop: string;
    weight: string;
    timestamp: string;
}

export default function FarmerSimulation() {
    const router = useRouter();

    // -- Command Center State --
    const [isOffline, setIsOffline] = useState(false);
    const [isRestrictedZone, setIsRestrictedZone] = useState(false);
    const [logs, setLogs] = useState<LogEntry[]>([]);

    // -- Phone App State --
    const [appState, setAppState] = useState<AppState>('IDLE');
    const [offlineQueue, setOfflineQueue] = useState<OfflineItem[]>([]);

    const addLog = (system: string, message: string, type: 'info' | 'success' | 'error' | 'warning' = 'info') => {
        const newLog: LogEntry = {
            id: Date.now() + Math.random(),
            system,
            message,
            type,
            time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };
        setLogs(prev => [...prev, newLog]);
    };

    // Initial Boot
    useEffect(() => {
        addLog('System', 'AyuTrace God-Mode Simulator initialized.', 'info');
        addLog('Auth', 'Node identity verified: PEER0.ORG1.FARMER', 'success');
    }, []);

    // Sync Logic when coming back online
    useEffect(() => {
        if (!isOffline && offlineQueue.length > 0) {
            addLog('Tracker', `Uplink restored. Processing ${offlineQueue.length} queued items...`, 'warning');

            setTimeout(() => {
                addLog('Fabric', `Batch proposal dispatched for ${offlineQueue.length} records...`, 'info');
            }, 1500);

            setTimeout(() => {
                setOfflineQueue([]);
                addLog('Ledger', 'Offline queue successfully synchronized and minted.', 'success');
            }, 3500);
        }
    }, [isOffline, offlineQueue.length]);

    // Handle Geo-Fence Toggle effect during active tracking
    useEffect(() => {
        if (appState === 'TRACKING') {
            if (isRestrictedZone) {
                addLog('GPS', '⚠️ ALARM: Escaped authorized Geo-Fence polygon.', 'error');
                addLog('RuleEngine', 'Compliance factor dropped critically.', 'warning');
            } else {
                addLog('GPS', 'Returned to authorized Safe Zone.', 'success');
            }
        }
    }, [isRestrictedZone, appState]);


    /* --- App Interaction Handlers --- */

    const handleStartTracking = () => {
        addLog('Action', 'Initialize Harvest Trip. Polling GPS...', 'info');
        setTimeout(() => {
            setAppState('TRACKING');
            if (isRestrictedZone) {
                addLog('GPS', '⚠️ ALARM: Started trip in Restricted Zone.', 'error');
            } else {
                addLog('GPS', 'Triangulating... Lock acquired at 22.30, 73.18.', 'success');
            }
        }, 800);
    };

    const handleStopTracking = () => {
        addLog('Action', 'Trip stopped. Compiling stats...', 'info');
        setTimeout(() => {
            setAppState('SUMMARY');
        }, 600);
    };

    const handleSubmitHarvest = (weight: string, cropName: string) => {
        addLog('Action', `Initiated Submission: ${cropName} (${weight}kg)`, 'info');

        // Simulate network delay
        setTimeout(() => {
            if (isRestrictedZone) {
                addLog('SmartContract', '❌ REJECTED: Invalid Geo-stamp. Harvest occurred in Restricted Zone.', 'error');
                addLog('System', 'Submission blocked by local policy.', 'warning');
                // We do not advance to SUCCESS if blocked by smart contract simulation
                return;
            }

            if (isOffline) {
                addLog('Storage', 'Network unreachable. Encrypting payload...', 'warning');
                addLog('Storage', 'Saved to Local SMS Queue.', 'info');

                setOfflineQueue(prev => [...prev, {
                    id: `HRV-${Math.floor(Math.random() * 1000)}`,
                    crop: cropName,
                    weight: weight,
                    timestamp: new Date().toISOString()
                }]);
                setAppState('SUCCESS');

            } else {
                addLog('Fabric', 'Proposal generated. Requesting endorsement...', 'info');

                setTimeout(() => {
                    addLog('SmartContract', 'Endorsement policy met. Geo-stamp verified valid.', 'success');

                    setTimeout(() => {
                        const hash = `0x${Math.random().toString(16).slice(2, 10).toUpperCase()}`;
                        addLog('Ledger', `Block minted. Hash: ${hash}`, 'success');
                        setAppState('SUCCESS');
                    }, 1000);
                }, 1500);
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen relative bg-slate-900 flex flex-col xl:flex-row items-center justify-center p-6 gap-8 xl:gap-16 font-sans overflow-hidden selection:bg-tech/30 selection:text-white">

            {/* Back Button */}
            <button
                onClick={() => router.push('/')}
                className="absolute top-6 left-6 flex items-center gap-2 text-white/50 hover:text-white transition-colors z-50 font-mono text-sm tracking-widest group"
            >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                SYSTEM ROOT
            </button>

            {/* --- LEFT: The Phone Simulator --- */}
            <PhoneSimulator
                appState={appState}
                setAppState={setAppState}
                isOffline={isOffline}
                isRestrictedZone={isRestrictedZone}
                onStartTracking={handleStartTracking}
                onStopTracking={handleStopTracking}
                onSubmitHarvest={handleSubmitHarvest}
                offlineQueueCount={offlineQueue.length}
            />

            {/* --- RIGHT: Command Center Backend --- */}
            <div className="flex-1 w-full max-w-3xl bg-forest-950/80 backdrop-blur-2xl border border-tech/20 rounded-3xl p-6 lg:p-8 flex flex-col shadow-[0_0_80px_rgba(100,204,197,0.05)] text-tech h-[720px] relative overflow-hidden">

                {/* Decorative Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(100,204,197,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(100,204,197,0.05)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none mix-blend-screen opacity-50"></div>

                <header className="flex flex-col mb-6 relative z-10 border-b border-tech/20 pb-4">
                    <h2 className="text-2xl lg:text-3xl font-bold font-mono text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] flex items-center gap-3">
                        <Server className="w-6 h-6 text-tech" />
                        TELEMETRY LOG
                    </h2>
                    <p className="text-sm font-mono text-tech/60 tracking-widest mt-1">SIMULATION ENVIRONMENT (GOD MODE)</p>
                </header>

                {/* Modular Control Panel */}
                <ControlPanel
                    isOffline={isOffline}
                    setIsOffline={setIsOffline}
                    isRestrictedZone={isRestrictedZone}
                    setIsRestrictedZone={setIsRestrictedZone}
                />

                {/* The Matrix Terminal Log */}
                <LogTerminal logs={logs} />

                {/* Lower Status Bar */}
                <div className="mt-6 flex items-center justify-between border-t border-tech/20 pt-4 relative z-10 font-mono text-xs text-tech/60">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${appState === 'TRACKING' ? 'bg-tech animate-ping' : 'bg-tech/30'}`}></div>
                            GPS_TRACKING
                        </span>
                        <span className="hidden sm:flex items-center gap-2">
                            <Network className="w-4 h-4" />
                            DISTR_LEDGER
                        </span>
                    </div>
                    <div className="tracking-widest">
                        v2.0(GodMode)
                    </div>
                </div>

            </div>

        </div>
    );
}
