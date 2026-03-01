"use client";

import { motion } from "framer-motion";

export function Architecture() {
    return (
        <section id="architecture" className="py-32 px-6 sm:px-12 max-w-7xl mx-auto relative border-t border-black/5">
            <div className="text-center mb-24">
                <h2 className="text-5xl md:text-7xl font-black text-black mb-6 tracking-tight">
                    Four-layer <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-black">Intelligence.</span>
                </h2>
                <p className="text-xl text-black/60 max-w-2xl mx-auto font-medium">
                    A rigid separation of concerns ensuring speed, stability, and provable logical correctness.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(300px,auto)] gap-6 max-w-6xl mx-auto">

                {/* Layer 1: Client (Bento Box) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="md:col-span-8 bg-[#fcfaf5] p-10 rounded-[2rem] border border-black/10 flex flex-col justify-between hover:shadow-xl transition-shadow relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-black/5 to-transparent rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
                    <div>
                        <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-md">1</div>
                        <h3 className="text-3xl font-black text-black mb-3">Client & Connectors</h3>
                        <p className="text-lg text-black/60 font-medium max-w-lg">
                            SDKs, Browser extensions, and MCP servers intercepting context seamlessly from your tools.
                        </p>
                    </div>
                    <div className="mt-12 flex gap-3 flex-wrap">
                        {["OpenAI Patch", "Chrome Ext", "Cursor MCP", "Python SDK"].map(tag => (
                            <span key={tag} className="px-4 py-2 bg-white border border-black/10 rounded-full text-sm font-bold shadow-sm">{tag}</span>
                        ))}
                    </div>
                </motion.div>

                {/* Layer 2: Governor (Bento Box - Purple Theme) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="md:col-span-4 bg-[#7c3aed] p-10 rounded-[2rem] border border-[#7c3aed] shadow-[0_0_40px_rgba(124,58,237,0.2)] flex flex-col justify-between text-white relative overflow-hidden group"
                >
                    <div className="absolute top-4 right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors"></div>
                    <div>
                        <div className="w-12 h-12 bg-white text-[#7c3aed] rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-md">2</div>
                        <h3 className="text-3xl font-black mb-3">Governor</h3>
                        <p className="text-white/80 font-medium text-lg leading-snug">
                            Enforces constraints, resolves conflicting facts, tracks provenance, and manages access control.
                        </p>
                    </div>
                </motion.div>

                {/* Layer 3: Memory Engine */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="md:col-span-5 bg-white p-10 rounded-[2rem] border border-black/10 shadow-sm flex flex-col justify-between hover:shadow-xl transition-shadow group"
                >
                    <div>
                        <div className="w-12 h-12 bg-black/5 text-black rounded-2xl flex items-center justify-center font-bold text-xl mb-6">3</div>
                        <h3 className="text-3xl font-black text-black mb-3">Memory Engine</h3>
                        <p className="text-black/60 font-medium text-lg">
                            Bi-temporal graph management, BM25 + Vector hybrid retrieval, and self-compressing summarizers.
                        </p>
                    </div>
                </motion.div>

                {/* Layer 4: Storage */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="md:col-span-7 bg-black p-10 rounded-[2rem] border border-black shadow-2xl flex flex-col justify-between text-white relative overflow-hidden group"
                >
                    {/* Matrix-like subtle background effect */}
                    <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDAwIj48L3JlY3Q+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNmZmYiPjwvcmVjdD4KPC9zdmc+')] pointer-events-none group-hover:opacity-20 transition-opacity"></div>

                    <div className="relative z-10 w-full h-full flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center font-bold text-xl mb-6 backdrop-blur-md">4</div>
                            <h3 className="text-3xl font-black mb-3">Persistent Backend</h3>
                            <p className="text-white/60 font-medium text-lg max-w-lg">
                                High-performance storage layer combining vector extensions with native graph relations.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                            <div>
                                <div className="text-white/40 text-xs font-bold uppercase mb-1">Vector</div>
                                <div className="font-mono text-[#7c3aed] font-bold">pgvector</div>
                            </div>
                            <div>
                                <div className="text-white/40 text-xs font-bold uppercase mb-1">Graph</div>
                                <div className="font-mono text-[#7c3aed] font-bold">FalkorDB</div>
                            </div>
                            <div>
                                <div className="text-white/40 text-xs font-bold uppercase mb-1">Relational</div>
                                <div className="font-mono text-[#7c3aed] font-bold">PostgreSQL</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
