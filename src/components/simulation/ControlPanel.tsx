'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ControlPanelProps {
    isOffline: boolean;
    setIsOffline: (val: boolean) => void;
    isRestrictedZone: boolean;
    setIsRestrictedZone: (val: boolean) => void;
}

export function ControlPanel({ isOffline, setIsOffline, isRestrictedZone, setIsRestrictedZone }: ControlPanelProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 relative z-10">

            {/* Network Uplink Toggle */}
            <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-white/5">
                <div className="flex flex-col">
                    <span className="text-xs font-mono font-bold tracking-widest text-white/50">NETWORK UPLINK</span>
                    <span className={`text-sm font-mono font-bold mt-1 ${isOffline ? 'text-red-400' : 'text-tech'}`}>
                        {isOffline ? 'OFFLINE (LOCAL STORAGE)' : 'ONLINE (CLOUD SYNC)'}
                    </span>
                </div>

                <button
                    onClick={() => setIsOffline(!isOffline)}
                    className={`relative w-16 h-8 rounded-full transition-colors duration-300 border shrink-0 ${isOffline ? 'bg-red-950/50 border-red-500/50' : 'bg-tech/20 border-tech/50'}`}
                >
                    <motion.div
                        className={`absolute top-1 w-6 h-6 rounded-full shadow-[0_0_10px] ${isOffline ? 'bg-red-500 shadow-red-500/50' : 'bg-tech shadow-tech/50'}`}
                        animate={{ left: isOffline ? '4px' : '36px' }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                </button>
            </div>

            {/* GPS Geo-Fence Toggle */}
            <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-white/5">
                <div className="flex flex-col">
                    <span className="text-xs font-mono font-bold tracking-widest text-white/50">SIMULATE GPS LOCATION</span>
                    <span className={`text-sm font-mono font-bold mt-1 ${isRestrictedZone ? 'text-red-400' : 'text-green-400'}`}>
                        {isRestrictedZone ? 'RESTRICTED ZONE' : 'SAFE ZONE'}
                    </span>
                </div>

                <button
                    onClick={() => setIsRestrictedZone(!isRestrictedZone)}
                    className={`relative w-16 h-8 rounded-full transition-colors duration-300 border shrink-0 ${isRestrictedZone ? 'bg-red-950/50 border-red-500/50' : 'bg-green-900/50 border-green-500/50'}`}
                >
                    <motion.div
                        className={`absolute top-1 w-6 h-6 rounded-full shadow-[0_0_10px] ${isRestrictedZone ? 'bg-red-500 shadow-red-500/50' : 'bg-green-500 shadow-green-500/50'}`}
                        animate={{ left: isRestrictedZone ? '36px' : '4px' }} /* Defaults to false (Safe Zone => left) */
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                </button>
            </div>

        </div>
    );
}
