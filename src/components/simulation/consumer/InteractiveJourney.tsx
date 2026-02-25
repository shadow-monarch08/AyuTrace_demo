import React from 'react';
import { MapPin, Calendar, FileText, Fingerprint, Box, ArrowRight } from 'lucide-react';
import { TimelineChapter } from './TimelineChapter';

interface InteractiveJourneyProps {
    isAuthentic: boolean;
}

export function InteractiveJourney({ isAuthentic }: InteractiveJourneyProps) {
    return (
        <div className="py-8">

            {/* CHAPTER 1: THE FARM */}
            <TimelineChapter index={0} title="Phase 1: Cultivation" icon="FARM" isAuthentic={isAuthentic}>
                {/* Mock Map Visual */}
                <div className="w-full h-32 bg-sage/10 rounded-xl mb-4 relative overflow-hidden border border-sage/20 flex flex-col items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(106,139,118,0.1)_0,transparent_100%)] mix-blend-multiply" />
                    <MapPin className="w-6 h-6 text-sage mb-1 relative z-10" />
                    <div className="w-16 h-16 rounded-full border-2 border-sage/30 absolute scale-150 animate-ping opacity-20" />
                    <span className="text-[10px] font-mono text-sage/70 font-bold tracking-widest relative z-10">GPS LOCK: SATARA, MH</span>
                </div>

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
                    <div>
                        <p className="text-slate-400 text-xs">Origin Node</p>
                        <p className="font-medium text-forest-900 flex items-center gap-1.5">Satara Agritech <Fingerprint className="w-3 h-3 text-turmeric" /></p>
                    </div>
                    <div>
                        <p className="text-slate-400 text-xs">Harvest Date</p>
                        <p className="font-medium text-forest-900 flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-sage" /> Oct 15, 2025</p>
                    </div>
                    <div className="col-span-2 mt-2 pt-2 border-t border-slate-100 flex justify-between items-center">
                        <span className="text-xs font-semibold text-sage bg-sage/10 px-2 py-1 rounded-md tracking-wide">ORGANIC CERTIFIED</span>
                        <span className="font-mono text-[10px] text-slate-400">TX: 0x9f...4a2</span>
                    </div>
                </div>
            </TimelineChapter>

            {/* CHAPTER 2: THE LAB */}
            <TimelineChapter index={1} title="Phase 2: Quality Assurance" icon="LAB" isAuthentic={isAuthentic}>

                {isAuthentic ? (
                    <>
                        <div className="flex items-center gap-3 mb-4 bg-green-50 border border-green-100 p-3 rounded-xl">
                            <FileText className="w-5 h-5 text-green-600" />
                            <div>
                                <p className="text-xs font-bold text-green-800 tracking-wide">NMPB STANDARDS MET</p>
                                <p className="text-[10px] text-green-600">Digital Certificate Minted</p>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm border-l-2 border-slate-100 pl-3 ml-2">
                            <div className="flex justify-between">
                                <span className="text-slate-500">Heavy Metals (Lead)</span>
                                <span className="font-mono font-bold text-forest-900">0.02 ppm</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Moisture Content</span>
                                <span className="font-mono font-bold text-forest-900">8.5%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Aflatoxins</span>
                                <span className="font-mono font-bold text-green-600">NEGATIVE</span>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col gap-3">
                        <div className="bg-red-100 border border-red-200 p-3 rounded-xl text-red-700 text-sm font-semibold">
                            BLOCKCHAIN MISMATCH
                        </div>
                        <p className="text-xs text-red-600/80 leading-relaxed">
                            The digital signature for this batch (SKU-99-8877) does not match any 'QA_PASSED' records on the ledger. This item likely bypassed safety protocols.
                        </p>
                    </div>
                )}

            </TimelineChapter>

            {/* CHAPTER 3: THE FACTORY */}
            <TimelineChapter index={2} title="Phase 3: Manufacturing" icon="FACTORY" isAuthentic={isAuthentic}>
                <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm">
                    <div>
                        <p className="text-slate-400 text-xs">Facility</p>
                        <p className="font-medium text-forest-900 flex items-center gap-1.5"><Box className="w-3.5 h-3.5 text-slate-400" /> Facility B</p>
                    </div>
                    <div>
                        <p className="text-slate-400 text-xs">Process</p>
                        <p className="font-medium text-forest-900">Cold-Ground</p>
                    </div>
                    <div className="col-span-2 bg-slate-50 p-3 rounded-xl flex items-center justify-between border border-slate-100">
                        <div>
                            <p className="text-[10px] text-slate-400 tracking-widest font-mono">SERIAL_NUMBER</p>
                            <p className="font-mono font-bold text-forest-900">SKU-99-8877</p>
                        </div>
                        <div className="w-8 h-8 bg-white shadow-sm rounded flex items-center justify-center">
                            <Fingerprint className="w-4 h-4 text-turmeric" />
                        </div>
                    </div>
                </div>
            </TimelineChapter>

        </div>
    );
}
