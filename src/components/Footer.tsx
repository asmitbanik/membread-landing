"use client";

import { motion } from "framer-motion";
import { Github, Terminal } from "lucide-react";

export function Footer() {
    return (
        <footer id="open-source" className="py-32 px-6 sm:px-12 bg-black text-white mt-24 relative overflow-hidden">
            {/* Background radial gradient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#7c3aed]/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
                <span className="text-[#7c3aed] font-bold tracking-widest uppercase mb-4 text-sm">
                    Open Source
                </span>
                <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
                    Join the <br /> Rebellion.
                </h2>
                <p className="text-xl md:text-2xl text-white/50 max-w-3xl mb-16 font-medium">
                    The agentic future cannot be built on amnesia. The foundation is laid. We need you to build the superstructure. MIT Licensed.
                </p>

                {/* Animated Terminal CTA */}
                <motion.div
                    className="bg-[#111] p-8 rounded-3xl border border-white/10 shadow-2xl w-full max-w-2xl mb-24 cursor-pointer group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => window.open('https://github.com/membread')}
                >
                    <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-white/20"></div>
                            <div className="w-3 h-3 rounded-full bg-white/20"></div>
                            <div className="w-3 h-3 rounded-full bg-white/20"></div>
                        </div>
                        <div className="text-white/40 text-xs font-mono uppercase tracking-widest">Clone Repository</div>
                    </div>

                    <div className="font-mono text-left flex items-start gap-4 text-lg md:text-xl">
                        <span className="text-[#7c3aed] mt-1"><Terminal size={24} /></span>
                        <div className="text-white/80 group-hover:text-white transition-colors">
                            <span className="text-[#c678dd]">git</span> clone https://github.com/membread<br />
                            <span className="text-[#c678dd]">npm</span> install<br />
                            <span className="text-white/40 italic cursor-blink">_</span>
                        </div>
                    </div>
                </motion.div>

                {/* Contribution Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
                    <Card title="Enhance Connectors" desc="Help build deep native integrations for Swift, Go, and Rust SDKs." />
                    <Card title="Optimize Compression" desc="Refine our background LLM prompt templates to increase token reduction." />
                    <Card title="Run Benchmarks" desc="Execute the LoCoMo suite against massive context windows and report bottlenecks." />
                </div>

                <div className="mt-32 border-t border-white/10 w-full pt-8 flex flex-col md:flex-row justify-between items-center text-white/30 text-sm font-medium">
                    <p>© {new Date().getFullYear()} Membread Core Team.</p>
                    <div className="flex items-center gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Documentation</a>
                        <a href="#" className="hover:text-white transition-colors">GitHub</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter X</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function Card({ title, desc }: { title: string, desc: string }) {
    return (
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors cursor-pointer group">
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#7c3aed] transition-colors">{title}</h3>
            <p className="text-white/50">{desc}</p>
        </div>
    );
}
