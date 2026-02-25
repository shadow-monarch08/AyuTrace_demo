'use client';

import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server } from 'lucide-react';

export interface LogEntry {
    id: number;
    system: string;
    message: string;
    type: 'info' | 'success' | 'error' | 'warning';
    time: string;
}

interface LogTerminalProps {
    logs: LogEntry[];
}

export function LogTerminal({ logs }: LogTerminalProps) {
    const logsEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll logic
    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className="flex-1 bg-[#020617] rounded-xl border border-tech/20 p-4 font-mono text-sm overflow-y-auto flex flex-col relative z-10 shadow-inner custom-scrollbar">
            <div className="flex-1 flex flex-col gap-2">
                <AnimatePresence initial={false}>
                    {logs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`flex items-start gap-3 py-1.5 px-2 rounded-md ${log.type === 'error' ? 'bg-red-950/30' : log.type === 'warning' ? 'bg-orange-950/30' : 'hover:bg-tech/5'}`}
                        >
                            <span className="text-slate-500 shrink-0">[{log.time}]</span>
                            <span className={`shrink-0 font-bold ${log.type === 'error' ? 'text-red-400' : log.type === 'warning' ? 'text-orange-400' : log.type === 'success' ? 'text-green-400' : 'text-blue-400'}`}>
                                [{log.system}]:
                            </span>
                            <span className={`${log.type === 'error' ? 'text-red-300' : log.type === 'warning' ? 'text-orange-300' : log.type === 'success' ? 'text-green-300' : 'text-tech/90'} break-words wrap-break-word`}>
                                {log.message}
                            </span>
                        </motion.div>
                    ))}
                </AnimatePresence>
                <div ref={logsEndRef} className="h-1 shrink-0" />
            </div>
        </div>
    );
}
