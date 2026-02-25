import React from 'react';
import { motion } from 'framer-motion';
import { PackageCheck, ShieldCheck, MapPin } from 'lucide-react';

export interface MfgBatch {
    id: string;
    crop: string;
    origin: string;
    status: 'QA_PASSED' | 'REJECTED' | 'MANUFACTURED';
}

interface VerifiedInventoryProps {
    batches: MfgBatch[];
    activeBatchId: string | null;
    onSelectBatch: (id: string) => void;
}

export function VerifiedInventory({ batches, activeBatchId, onSelectBatch }: VerifiedInventoryProps) {
    // Only show batches that haven't been manufactured yet
    const displayBatches = batches.filter(b => b.status !== 'MANUFACTURED');

    return (
        <div className="bg-slate-900/40 backdrop-blur-xl border border-tech/20 rounded-3xl p-6 flex flex-col h-full shadow-[0_0_40px_rgba(100,204,197,0.02)]">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-3 mb-6">
                <PackageCheck className="w-5 h-5 text-tech" />
                RAW MATERIALS INTAKE
            </h2>

            <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                {displayBatches.map((batch) => (
                    <motion.div
                        key={batch.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => onSelectBatch(batch.id)}
                        className={`p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer
              ${activeBatchId === batch.id
                                ? 'bg-tech/10 border-tech shadow-[inset_0_0_20px_rgba(100,204,197,0.2)]'
                                : 'bg-slate-800/50 border-white/5 hover:border-tech/30'}`}
                    >
                        {activeBatchId === batch.id && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-tech shadow-[0_0_10px_#64CCC5]" />
                        )}

                        <div className="flex justify-between items-start mb-2">
                            <span className="font-mono text-xs text-tech/60 tracking-widest">{batch.id}</span>
                            <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold tracking-wider ${batch.status === 'QA_PASSED' ? 'bg-green-500/20 text-green-400 border border-green-500/30 shadow-[0_0_10px_rgba(74,222,128,0.2)]' :
                                    'bg-red-500/20 text-red-400 border border-red-500/30'
                                }`}>
                                <ShieldCheck className="w-3 h-3" />
                                {batch.status === 'QA_PASSED' ? 'LAB VERIFIED' : 'REJECTED BATCH'}
                            </span>
                        </div>

                        <h3 className="font-bold text-white mb-2 group-hover:text-tech transition-colors">{batch.crop}</h3>

                        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/50 p-2 rounded-lg border border-white/5">
                            <MapPin className="w-3.5 h-3.5 text-tech/50" />
                            Origin: {batch.origin}
                        </div>

                    </motion.div>
                ))}
                {displayBatches.length === 0 && (
                    <div className="text-center text-slate-500 font-mono text-sm mt-10">
                        NO PENDING BATCHES IN QUEUE
                    </div>
                )}
            </div>
        </div>
    );
}
