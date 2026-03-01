"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Terminal } from "lucide-react";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative min-h-[110vh] flex flex-col items-center justify-start pt-32 px-6 sm:px-12 overflow-hidden bg-gradient-to-b from-[#f5f1e9] to-[#f5f1e9]/80"
        >
            <motion.div
                style={{ y, opacity }}
                className="max-w-5xl mx-auto flex flex-col items-center text-center z-10 w-full"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8"
                >
                    <span className="inline-block py-1.5 px-4 rounded-full bg-black/5 border border-black/10 text-xs font-bold tracking-widest uppercase mb-8 text-black/80 shadow-sm backdrop-blur-sm">
                        The Nervous System of AI
                    </span>
                    <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-8 text-black leading-[1.1]">
                        Stop Building <br /> Amnesiac Agents.
                    </h1>
                    <p className="text-lg sm:text-2xl text-black/60 max-w-3xl mx-auto leading-relaxed font-medium">
                        AI forgets between sessions. Continuity dies. Workflows break.
                        Membread is the bi-temporal knowledge graph that remembers context across sessions, users, tasks, and tools.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 w-full max-w-lg"
                >
                    <button className="bg-black text-white px-8 py-4 rounded-full text-lg font-bold w-full sm:w-auto shadow-[0_0_40px_rgba(0,0,0,0.15)] hover:scale-105 active:scale-95 transition-all">
                        Install Membread
                    </button>
                    <button className="bg-white/80 backdrop-blur-md text-black border border-black/10 px-8 py-4 rounded-full text-lg font-bold w-full sm:w-auto hover:bg-white transition-all flex items-center justify-center gap-2 shadow-sm">
                        <Terminal size={20} /> Docs
                    </button>
                </motion.div>
            </motion.div>

            {/* Animated Background Nodes representing fragmentation to connection */}
            {/* Placed below the content naturally, not overlapping */}
            <div className="relative w-full max-w-4xl aspect-[2/1] sm:aspect-[3/1] mt-8 z-0">
                <ConnectionsAnimation />
            </div>
        </section>
    );
}

function ConnectionsAnimation() {
    return (
        <div className="absolute inset-0 flex items-center justify-center scale-75 sm:scale-100">
            {/* Central Node */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/30 flex items-center justify-center shadow-[0_0_100px_rgba(124,58,237,0.3)] z-10 backdrop-blur-md"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#7c3aed] flex items-center justify-center shadow-[0_0_40px_rgba(124,58,237,0.6)]">
                    <span className="text-white font-black text-xs sm:text-sm tracking-widest">CORE</span>
                </div>
            </motion.div>

            {/* Orbiting text nodes */}
            <Node text="ChatGPT" angle={0} d="160px" />
            <Node text="Claude" angle={45} d="190px" delay={0.2} />
            <Node text="Cursor" angle={90} d="150px" delay={0.4} />
            <Node text="CrewAI" angle={135} d="210px" delay={0.6} />
            <Node text="LangChain" angle={180} d="180px" delay={0.8} />
            <Node text="Vapi" angle={225} d="200px" delay={1.0} />
            <Node text="Zapier" angle={270} d="160px" delay={1.2} />
            <Node text="AutoGen" angle={315} d="220px" delay={1.4} />

            {/* SVG Connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: "visible" }}>
                <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
                        <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.8" />
                    </linearGradient>
                </defs>

                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
                    const delay = i * 0.15;
                    return (
                        <motion.path
                            key={i}
                            d={`M 50% 50% L ${50 + Math.cos((angle * Math.PI) / 180) * 20}% ${50 + Math.sin((angle * Math.PI) / 180) * 40}%`}
                            stroke="url(#grad)"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="4 4"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.5, delay, repeat: Infinity, repeatType: "reverse" }}
                        />
                    );
                })}
            </svg>
        </div>
    );
}

function Node({ text, angle, d, delay = 0 }: { text: string; angle: number; d: string; delay?: number }) {
    const x = Math.cos((angle * Math.PI) / 180);
    const y = Math.sin((angle * Math.PI) / 180);

    return (
        <motion.div
            className="absolute top-1/2 left-1/2 px-4 py-2 bg-white/90 backdrop-blur-sm border border-black/10 rounded-full shadow-lg text-xs sm:text-sm font-bold text-black whitespace-nowrap z-20"
            style={{
                transform: `translate(calc(-50% + ${x} * ${d}), calc(-50% + ${y} * ${d}))`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + delay, duration: 0.5, type: "spring" }}
        >
            {text}
        </motion.div>
    );
}
