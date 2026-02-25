'use client';

import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network } from 'lucide-react';

export interface LedgerEntry {
    id: number;
    node: string;
    txHash: string;
    message: string;
    status: 'info' | 'success' | 'warning' | 'error';
    timestamp: string;
}

interface LabLedgerProps {
    logs: LedgerEntry[];
}

export function LabLedger({ logs }: LabLedgerProps) {
    const logsEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className="bg-slate-900/40 backdrop-blur-xl border border-tech/20 rounded-3xl p-6 flex flex-col h-full shadow-[0_0_40px_rgba(100,204,197,0.02)]">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-3 mb-6">
                <Network className="w-5 h-5 text-tech" />
                HYPERLEDGER LOGS
            </h2>

            <div className="flex-1 bg-[#020617] rounded-xl border border-tech/20 p-4 font-mono text-xs overflow-y-auto flex flex-col relative z-10 shadow-inner custom-scrollbar">
                <div className="flex-1 flex flex-col gap-3">
                    <AnimatePresence initial={false}>
                        {logs.map((log) => (
                            <motion.div
                                key={log.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`flex flex-col gap-1 p-2 rounded border-l-2 ${log.status === 'success' ? 'border-green-500 bg-green-500/5' :
                                        log.status === 'error' ? 'border-red-500 bg-red-500/5' :
                                            log.status === 'warning' ? 'border-orange-500 bg-orange-500/5' :
                                                'border-tech bg-tech/5'
                                    }`}
                            >
                                <div className="flex justify-between items-start text-slate-500">
                                    <span>[{log.timestamp}]</span>
                                    <span className="text-[9px] bg-slate-800 px-1 rounded truncate max-w-[100px]">{log.txHash}</span>
                                </div>
                                <div className="flex items-start gap-2 mt-1">
                                    <span className={`font-bold ${log.status === 'success' ? 'text-green-400' :
                                            log.status === 'error' ? 'text-red-400' :
                                                log.status === 'warning' ? 'text-orange-400' :
                                                    'text-tech'
                                        }`}>[{log.node}]</span>
                                    <span className="text-slate-300 wrap-break-word break-words">{log.message}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={logsEndRef} className="h-1 shrink-0" />
                </div>
            </div>
        </div>
    );
}
