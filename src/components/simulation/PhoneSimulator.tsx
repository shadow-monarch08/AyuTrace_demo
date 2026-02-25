'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Signal, Wifi, WifiOff, Battery, User, MapPin, StopCircle, CheckCircle, AlertTriangle, ShieldCheck, QrCode, Sprout, ChevronDown, Flag, HardDrive } from 'lucide-react';

export type AppState = 'IDLE' | 'TRACKING' | 'SUMMARY' | 'SUCCESS';

interface PhoneSimulatorProps {
    appState: AppState;
    setAppState: (state: AppState) => void;
    isOffline: boolean;
    isRestrictedZone: boolean;
    onStartTracking: () => void;
    onStopTracking: () => void;
    onSubmitHarvest: (weight: string, cropName: string) => void;
    offlineQueueCount: number;
}

export function PhoneSimulator({
    appState,
    setAppState,
    isOffline,
    isRestrictedZone,
    onStartTracking,
    onStopTracking,
    onSubmitHarvest,
    offlineQueueCount
}: PhoneSimulatorProps) {

    const [timer, setTimer] = useState(0);
    const [distance, setDistance] = useState(0);
    const [cropName, setCropName] = useState('Ashwagandha');
    const [weight, setWeight] = useState('');
    const [isCropDropdownOpen, setIsCropDropdownOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState('9:41');
    const cropOptions = ["Ashwagandha", "Turmeric", "Tulsi (Holy Basil)", "Neem"];

    // Handle Real-Time Clock
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, '0');
            hours = hours % 12;
            hours = hours ? hours : 12; // the hour '0' should be '12'
            setCurrentTime(`${hours}:${minutes}`);
        };

        updateTime(); // Fetch time immediately on mount
        const interval = setInterval(updateTime, 1000 * 60); // Update every minute
        return () => clearInterval(interval);
    }, []);

    // Handle Tracking Timer and Distance Simulation
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (appState === 'TRACKING') {
            interval = setInterval(() => {
                setTimer(prev => prev + 1);
                setDistance(prev => prev + (Math.random() * 0.05)); // Simulate movement
            }, 1000);
        } else {
            setTimer(0);
            setDistance(0);
        }
        return () => clearInterval(interval);
    }, [appState]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const isAlarmState = appState === 'TRACKING' && isRestrictedZone;

    return (
        <div className={`relative shrink-0 w-[340px] h-[720px] rounded-[3.5rem] p-3 border transition-colors duration-500
      ${isAlarmState
                ? 'bg-red-950 border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.3)]'
                : 'bg-slate-800 border-slate-700 shadow-[20px_20px_40px_rgba(2,6,23,0.8),-10px_-10px_30px_rgba(30,41,59,0.5)]'
            }`}
        >
            {/* Inner Glass Screen */}
            <div className={`w-full h-full rounded-[2.8rem] overflow-hidden flex flex-col relative shadow-inner transition-colors duration-500 ${isAlarmState ? 'bg-red-50' : 'bg-clay-200'}`}>

                {/* Status Bar & Notch */}
                <div className="absolute top-0 w-full z-50 flex justify-center pointer-events-none pt-2">
                    <div className="w-32 h-6 bg-slate-900 rounded-full"></div>
                </div>

                {/* Global Header */}
                <header className={`pt-12 pb-6 px-6 relative rounded-b-4xl shadow-md transition-colors duration-500 z-20 
          ${isAlarmState ? 'bg-red-600' : isOffline ? 'bg-slate-700' : 'bg-forest-900'} text-white`}
                >
                    {/* Status indicators */}
                    <div className="absolute top-4 w-[calc(100%-3rem)] flex justify-between items-center text-xs text-white/80 font-medium">
                        <span>{currentTime}</span>
                        <div className="flex gap-1.5 items-center">
                            <Signal className="w-3.5 h-3.5" />
                            {isOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-400" /> : <Wifi className="w-3.5 h-3.5" />}
                            <Battery className="w-4 h-4 ml-1" />
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                        <div>
                            <h1 className="text-xl font-bold font-sans">AyuTrace</h1>
                            <p className="text-sm opacity-70 font-mono tracking-widest uppercase truncate max-w-[150px]">
                                {isAlarmState ? 'GEO-FENCE BREACH' : isOffline ? 'No Signal' : 'Connected (4G)'}
                            </p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
                            <User className="w-5 h-5 text-white" />
                        </div>
                    </div>
                </header>

                {/* Main Content Area (Animated Screens) */}
                <div className="flex-1 relative z-10 overflow-hidden">
                    <AnimatePresence mode="wait">

                        {/* SCREEN 1: IDLE */}
                        {appState === 'IDLE' && (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center"
                            >
                                <div className="w-20 h-20 bg-forest-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
                                    <MapPin className="w-10 h-10 text-forest-500" />
                                </div>
                                <h2 className="text-2xl font-bold text-forest-900 mb-2">Welcome, Ram</h2>
                                <p className="text-slate-500 mb-10 text-sm">Ready to begin today's harvest cycle? Ensure your GPS is enabled.</p>

                                <button
                                    onClick={onStartTracking}
                                    className="w-full py-4 bg-forest-900 text-white rounded-2xl font-bold text-lg shadow-clay hover:bg-forest-800 transition-colors"
                                >
                                    Start Harvest Trip
                                </button>

                                {offlineQueueCount > 0 && (
                                    <div className="mt-8 py-2 px-4 rounded-xl bg-orange-100 border border-orange-200 flex items-center gap-2 text-orange-800 text-xs font-bold w-full justify-center">
                                        <HardDrive className="w-4 h-4" />
                                        <span>{offlineQueueCount} items in Outbox</span>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {/* SCREEN 2: TRACKING */}
                        {appState === 'TRACKING' && (
                            <motion.div
                                key="tracking"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, y: 50 }}
                                className="absolute inset-0 p-6 flex flex-col"
                            >
                                <div className="flex-1 flex flex-col items-center justify-center relative">

                                    {/* Radar Ripple Effect */}
                                    <div className="relative w-48 h-48 flex items-center justify-center mb-4">
                                        <motion.div
                                            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className={`absolute inset-0 rounded-full ${isAlarmState ? 'bg-red-400' : 'bg-forest-400'}`}
                                        />
                                        <div className={`w-32 h-32 rounded-full flex items-center justify-center shadow-inner z-10 ${isAlarmState ? 'bg-red-100 border-4 border-red-500' : 'bg-white border-4 border-forest-500'}`}>
                                            {isAlarmState ? (
                                                <AlertTriangle className="w-12 h-12 text-red-500 animate-pulse" />
                                            ) : (
                                                <MapPin className="w-12 h-12 text-forest-500" />
                                            )}
                                        </div>
                                    </div>

                                    <h2 className={`text-3xl font-mono font-bold mb-2 ${isAlarmState ? 'text-red-600' : 'text-forest-900'}`}>
                                        {formatTime(timer)}
                                    </h2>
                                    <p className="text-slate-500 font-medium">Distance: {distance.toFixed(2)} km</p>

                                    {isAlarmState ? (
                                        <div className="mt-4 px-4 py-1.5 bg-red-100 text-red-700 rounded-full text-xs font-bold tracking-widest uppercase border border-red-200">
                                            Restricted Zone Breach
                                        </div>
                                    ) : (
                                        <div className="mt-4 px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold tracking-widest border border-green-200">
                                            Inside Safe Parameter
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={onStopTracking}
                                    className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold text-lg shadow-clay hover:bg-red-600 transition-colors flex items-center justify-center gap-2 mt-auto"
                                >
                                    <StopCircle className="w-6 h-6" /> Stop & Weigh
                                </button>
                            </motion.div>
                        )}

                        {/* SCREEN 3: SUMMARY / FORM */}
                        {appState === 'SUMMARY' && (
                            <motion.div
                                key="summary"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="absolute inset-0 p-6 flex flex-col overflow-y-auto custom-scrollbar"
                            >
                                <h2 className="text-xl font-bold text-forest-900 mb-4 flex items-center gap-2 mt-2">
                                    <Flag className="w-5 h-5 text-forest-500" /> Trip Summary
                                </h2>

                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                                        <p className="text-xs text-slate-400 mb-1">Duration</p>
                                        <p className="font-mono font-bold text-forest-900">{formatTime(timer)}</p>
                                    </div>
                                    <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                                        <p className="text-xs text-slate-400 mb-1">Compliance</p>
                                        <p className="font-mono font-bold text-forest-900">{isRestrictedZone ? 'FAIL' : '99.8%'}</p>
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Crop Type</label>
                                        <div className="relative z-20">
                                            <div
                                                onClick={() => setIsCropDropdownOpen(!isCropDropdownOpen)}
                                                className="w-full p-3.5 rounded-xl bg-white shadow-[inset_2px_2px_5px_rgba(0,0,0,0.03)] border-none font-medium text-forest-900 cursor-pointer flex justify-between items-center transition-all hover:bg-slate-50"
                                            >
                                                <span>{cropName}</span>
                                                <ChevronDown className={`w-5 h-5 text-forest-500 transition-transform ${isCropDropdownOpen ? 'rotate-180' : ''}`} />
                                            </div>

                                            <AnimatePresence>
                                                {isCropDropdownOpen && (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                                                        transition={{ duration: 0.15 }}
                                                        className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-clay border border-slate-100 overflow-hidden z-30 flex flex-col"
                                                    >
                                                        {cropOptions.map((option) => (
                                                            <div
                                                                key={option}
                                                                onClick={() => { setCropName(option); setIsCropDropdownOpen(false); }}
                                                                className={`p-3 text-sm font-medium cursor-pointer transition-colors ${cropName === option ? 'bg-forest-50 text-forest-900' : 'text-slate-600 hover:bg-slate-50 hover:text-forest-900'}`}
                                                            >
                                                                {option}
                                                            </div>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5 relative z-10">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Harvest Weight (kg)</label>
                                        <input
                                            type="number"
                                            placeholder="e.g. 250"
                                            value={weight}
                                            onChange={(e) => setWeight(e.target.value)}
                                            className="w-full p-3.5 rounded-xl bg-white shadow-[inset_2px_2px_5px_rgba(0,0,0,0.03)] border-none font-medium text-forest-900 outline-none focus:ring-2 focus:ring-forest-500/50 transition-all placeholder:font-light placeholder:text-slate-300"
                                        />
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-200">
                                    <button
                                        onClick={() => onSubmitHarvest(weight, cropName)}
                                        disabled={!weight}
                                        className="w-full py-4 bg-[#F0F2F5] text-forest-900 font-bold rounded-xl shadow-[6px_6px_12px_#d1d9e6,-6px_-6px_12px_#ffffff] hover:text-forest-500 active:shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] transition-all disabled:opacity-50"
                                    >
                                        Submit to Ledger
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* SCREEN 4: SUCCESS / QUEUED */}
                        {appState === 'SUCCESS' && (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute inset-0 bg-white p-6 flex flex-col items-center justify-center text-center"
                            >
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-sm ${isOffline ? 'bg-orange-100 text-orange-500' : 'bg-green-100 text-green-600'}`}>
                                    {isOffline ? <HardDrive className="w-10 h-10" /> : <CheckCircle className="w-10 h-10" />}
                                </div>

                                <h3 className="text-2xl font-bold text-forest-900 mb-2">
                                    {isOffline ? 'Saved to Outbox' : 'Blockchain Confirmed'}
                                </h3>
                                <p className="text-sm text-slate-500 mb-8 max-w-xs px-4">
                                    {isOffline
                                        ? 'Data collected and encrypted. Waiting for network signal to transmit.'
                                        : 'Asset successfully minted onto the Hyperledger network.'}
                                </p>

                                {!isOffline && (
                                    <div className="w-32 h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center p-2 mb-6">
                                        <QrCode className="w-full h-full text-forest-900" />
                                    </div>
                                )}

                                <span className={`px-4 py-2 rounded-full text-xs font-mono font-bold mb-8 ${isOffline ? 'bg-orange-50 text-orange-600 border border-orange-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                                    {isOffline ? `PENDING SYNC (${offlineQueueCount} IN QUEUE)` : `HASH: 0x${Math.random().toString(16).slice(2, 10).toUpperCase()}`}
                                </span>

                                <button
                                    onClick={() => {
                                        setWeight('');
                                        setAppState('IDLE');
                                    }}
                                    className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-forest-900 font-bold rounded-xl transition-colors mt-auto"
                                >
                                    Return to Dashboard
                                </button>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
