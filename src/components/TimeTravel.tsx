"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MoveRight, History } from "lucide-react";

export function TimeTravel() {
    const [sliderValue, setSliderValue] = useState(100);

    const calculateDate = (val: number) => {
        const today = new Date();
        const daysAgo = Math.floor((100 - val) * 0.9);
        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() - daysAgo);
        return targetDate.toISOString().split("T")[0];
    };

    const currentDateStr = calculateDate(sliderValue);

    // States tied to timeline
    const isPast = sliderValue < 50;
    const userTier = isPast ? "Basic" : "Enterprise";
    const preference = isPast ? "SQL" : "GraphDB";
    const activeEvent = sliderValue >= 50
        ? "User upgraded to Enterprise and requested GraphDB features."
        : "User onboarded. Initial preferences recorded.";

    return (
        <section id="time-travel" className="py-32 px-6 sm:px-12 max-w-7xl mx-auto">
            <div className="text-center mb-24">
                <h2 className="text-5xl md:text-7xl font-black text-black mb-6 tracking-tight">
                    Time travel is <span className="text-[#7c3aed]">real.</span>
                </h2>
                <p className="text-xl text-black/60 max-w-2xl mx-auto font-medium">
                    Membread tracks what your system knows and exactly when it learned it. Drag the timeline to see how the graph changes. Discard hallucinated, conflicting facts.
                </p>
            </div>

            <div className="bg-[#111] rounded-[2.5rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col items-center">

                {/* Glow Effects */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-[400px] bg-[#7c3aed]/10 blur-[100px] pointer-events-none rounded-full" />

                {/* The Timeline Interaction */}
                <div className="w-full max-w-3xl relative z-20 mb-16">
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-white/40 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                            <History size={14} /> 3 Months Ago
                        </span>
                        <div className="bg-white/10 px-4 py-2 rounded-full border border-white/20 text-white font-mono text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                            as_of="{currentDateStr}"
                        </div>
                        <span className="text-[#7c3aed] font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                            Present Day
                        </span>
                    </div>

                    <div className="relative group py-4">
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliderValue}
                            onChange={(e) => setSliderValue(Number(e.target.value))}
                            className="w-full h-3 bg-white/5 rounded-full appearance-none cursor-ew-resize relative z-10"
                            style={{
                                background: `linear-gradient(to right, #7c3aed 0%, #7c3aed ${sliderValue}%, rgba(255,255,255,0.05) ${sliderValue}%, rgba(255,255,255,0.05) 100%)`
                            }}
                        />
                        {/* Custom thumb style fallback */}
                        <div
                            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-[0_0_15px_rgba(124,58,237,0.8)] border-4 border-[#7c3aed] pointer-events-none transition-transform group-hover:scale-110"
                            style={{ left: `calc(${sliderValue}% - 12px)` }}
                        />
                    </div>

                    <div className="mt-4 text-center text-white/60 font-medium italic text-sm h-6">
                        * {activeEvent}
                    </div>
                </div>

                {/* Display Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl z-10">

                    {/* CODE UI */}
                    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-xl group">
                        <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                            </div>
                            <span className="text-white/40 text-xs font-mono">agent_query.py</span>
                        </div>

                        <div className="p-6 font-mono text-sm sm:text-base">
                            <p className="text-[#7c3aed] mb-4 opacity-50"># Returning facts valid on {currentDateStr}</p>
                            <p className="text-white/90 leading-loose">
                                <span className="text-[#c678dd]">await</span> mem.query(<br />
                                &nbsp;&nbsp;<span className="text-[#98c379]">"user_tier, preference"</span>,<br />
                                &nbsp;&nbsp;as_of=<span className="text-[#e5c07b]">"{currentDateStr}"</span><br />
                                )
                            </p>

                            <div className="mt-6 pt-6 border-t border-white/5">
                                <p className="text-[#61afef] flex items-start gap-4">
                                    <MoveRight className="text-white/30 shrink-0 mt-1" size={16} />
                                    <span>
                                        {`{`} <br />
                                        &nbsp;&nbsp;"tier": <motion.span key={userTier} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-[#98c379] font-bold">"{userTier}"</motion.span>, <br />
                                        &nbsp;&nbsp;"preference": <motion.span key={preference} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-[#98c379] font-bold">"{preference}"</motion.span> <br />
                                        {`}`}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* VISUAL GRAPH UI */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex items-center justify-center relative min-h-[350px]">
                        {/* Background Grid */}
                        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                        <div className="relative w-full h-full flex items-center justify-center">
                            {/* Root Node */}
                            <div className="absolute z-20 w-16 h-16 bg-white rounded-full flex items-center justify-center font-black text-black shadow-[0_0_40px_rgba(255,255,255,0.2)]">u_99</div>

                            {/* Past Node (Basic) */}
                            <motion.div
                                animate={{ opacity: isPast ? 1 : 0.3, scale: isPast ? 1 : 0.9 }}
                                className="absolute right-1/2 top-1/4 -translate-y-1/2 translate-x-12 z-10"
                            >
                                <div className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${isPast ? 'bg-[#7c3aed]/20 border-[#7c3aed] text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]' : 'bg-black/50 border-white/10 text-white/50'}`}>
                                    Tier: Basic
                                </div>
                                {/* SVG connection line */}
                                <svg className="absolute top-full right-0 w-24 h-24 overflow-visible -z-10 -translate-x-4 -translate-y-2">
                                    <path d="M 0 0 L 80 80" stroke={isPast ? "#7c3aed" : "rgba(255,255,255,0.1)"} strokeWidth="2" strokeDasharray={isPast ? "0" : "4 4"} />
                                </svg>
                            </motion.div>

                            {/* Present Node (Enterprise) */}
                            <motion.div
                                animate={{ opacity: !isPast ? 1 : 0, scale: !isPast ? 1 : 0.8 }}
                                className="absolute left-1/2 top-1/4 -translate-y-1/2 -translate-x-12 z-10"
                            >
                                <div className="px-4 py-2 rounded-xl text-sm font-bold bg-[#7c3aed] border-2 border-[#7c3aed] text-white shadow-[0_0_30px_rgba(124,58,237,0.6)]">
                                    Tier: Enterprise
                                </div>
                                <svg className="absolute top-full left-0 w-24 h-24 overflow-visible -z-10 translate-x-4 -translate-y-2">
                                    <path d="M 0 0 L -80 80" stroke="#7c3aed" strokeWidth="2" />
                                </svg>
                            </motion.div>

                            {/* Timestamp tags */}
                            <motion.div animate={{ opacity: isPast ? 1 : 0.2 }} className="absolute right-1/2 translate-x-20 top-0 text-[10px] text-white/40 uppercase font-mono mt-8">Valid: Past</motion.div>
                            <motion.div animate={{ opacity: !isPast ? 1 : 0 }} className="absolute left-1/2 -translate-x-20 top-0 text-[10px] text-[#7c3aed] uppercase font-mono mt-8">Valid: Scope</motion.div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
