import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, Clock, ChevronRight, User } from 'lucide-react';

export interface LabSample {
    id: string;
    crop: string;
    farmerId: string;
    timestamp: string;
    status: 'PENDING' | 'ANALYZING' | 'VALIDATED' | 'REJECTED';
}

interface IncomingQueueProps {
    samples: LabSample[];
    activeSampleId: string | null;
    onSelectSample: (id: string) => void;
}

export function IncomingQueue({ samples, activeSampleId, onSelectSample }: IncomingQueueProps) {
    return (
        <div className="bg-slate-900/40 backdrop-blur-xl border border-tech/20 rounded-3xl p-6 flex flex-col h-full shadow-[0_0_40px_rgba(100,204,197,0.02)]">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-3 mb-6">
                <PackageSearch className="w-5 h-5 text-tech" />
                INCOMING QUEUE
            </h2>

            <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                {samples.map((sample) => (
                    <motion.div
                        key={sample.id}
                        whileHover={{ scale: sample.status === 'PENDING' ? 1.02 : 1 }}
                        onClick={() => sample.status === 'PENDING' && onSelectSample(sample.id)}
                        className={`p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden group 
              ${sample.status === 'PENDING' ? 'cursor-pointer hover:border-tech/30' : 'opacity-70'}
              ${activeSampleId === sample.id
                                ? 'bg-tech/10 border-tech shadow-[inset_0_0_20px_rgba(100,204,197,0.2)]'
                                : 'bg-slate-800/50 border-white/5'}`}
                    >
                        {activeSampleId === sample.id && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-tech shadow-[0_0_10px_#64CCC5]" />
                        )}

                        <div className="flex justify-between items-start mb-2">
                            <span className="font-mono text-xs text-tech/60 tracking-widest">{sample.id}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold tracking-wider ${sample.status === 'PENDING' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                                    sample.status === 'ANALYZING' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 animate-pulse' :
                                        sample.status === 'VALIDATED' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                                            'bg-red-500/20 text-red-400 border border-red-500/30'
                                }`}>
                                {sample.status}
                            </span>
                        </div>

                        <h3 className="font-bold text-white mb-1 group-hover:text-tech transition-colors">{sample.crop}</h3>

                        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Node: {sample.farmerId}</span>
                            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {sample.timestamp}</span>
                        </div>

                        {activeSampleId !== sample.id && sample.status === 'PENDING' && (
                            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
