import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, FlaskConical, Factory, CheckCircle, AlertOctagon } from 'lucide-react';

interface TimelineChapterProps {
    index: number;
    title: string;
    icon: 'FARM' | 'LAB' | 'FACTORY';
    isAuthentic: boolean;
    children: React.ReactNode;
}

export function TimelineChapter({ index, title, icon, isAuthentic, children }: TimelineChapterProps) {
    // Determine if this specific step should show a "broken chain" in fake mode
    // For the demo, we break the chain at the LAB step
    const isBroken = !isAuthentic && icon === 'LAB';

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.3 }}
            className="relative pl-12 mb-16 last:mb-0"
        >
            {/* The Connecting Line */}
            {index < 2 && (
                <div className={`absolute left-[23px] top-12 bottom-[-64px] w-0.5 ${isBroken ? 'bg-red-200 border-l border-dashed border-red-500' : 'bg-turmeric/50'}`} />
            )}

            {/* The Node Icon */}
            <div className={`absolute left-0 top-0 w-12 h-12 rounded-full flex items-center justify-center border-4 shadow-sm z-10 
        ${isBroken ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-cream text-forest-900'}`}
            >
                {isBroken ? <AlertOctagon className="w-5 h-5" /> :
                    icon === 'FARM' ? <Leaf className="w-5 h-5 text-sage" /> :
                        icon === 'LAB' ? <FlaskConical className="w-5 h-5 text-tech" /> :
                            <Factory className="w-5 h-5 text-slate-500" />}
            </div>

            {/* Chapter Content */}
            <div className="pt-2">
                <h3 className={`text-lg font-bold font-outfit flex items-center gap-2 mb-4 ${isBroken ? 'text-red-700' : 'text-forest-900'}`}>
                    {title}
                    {isAuthentic && <CheckCircle className="w-4 h-4 text-green-500" />}
                </h3>

                <div className={`bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border 
          ${isBroken ? 'border-red-200 bg-red-50/50' : 'border-slate-100'}`}
                >
                    {children}
                </div>
            </div>
        </motion.div>
    );
}
