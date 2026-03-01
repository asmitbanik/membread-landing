"use client";

import { motion } from "framer-motion";

const connectionTypes = [
    {
        category: "Browser Extensions",
        desc: "Captures conversations directly from the browser window.",
        apps: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Microsoft Copilot"]
    },
    {
        category: "MCP Servers",
        desc: "Plugs seamlessly into your local development environments.",
        apps: ["Claude Code", "Cursor", "Windsurf", "VS Code Copilot"]
    },
    {
        category: "Webhooks",
        desc: "Real-time sync from external platforms and voice agents.",
        apps: ["Vapi", "Retell", "Bland", "Zapier", "HubSpot", "Salesforce", "Zendesk"]
    },
    {
        category: "SDK Callbacks",
        desc: "Natively binds to the multi-agent frameworks you already use.",
        apps: ["LangChain", "CrewAI", "AutoGen", "OpenAI Integrations"]
    }
];

export function Connections() {
    return (
        <section id="connections" className="py-32 px-6 sm:px-12 max-w-7xl mx-auto relative border-t border-black/5">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-black/20 to-transparent"></div>

            <div className="text-center mb-24 relative z-10 mt-10">
                <h2 className="text-5xl md:text-7xl font-black text-black mb-6 tracking-tight">
                    Connects to <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-black/50">Everything.</span>
                </h2>
                <p className="text-xl text-black/60 max-w-2xl mx-auto font-medium">
                    Membread doesn't require rewriting your stack. It sits elegantly beneath the tools you already rely on, functioning as their shared nervous system.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                {connectionTypes.map((type, i) => (
                    <motion.div
                        key={type.category}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: i * 0.1, duration: 0.6, type: "spring", stiffness: 100 }}
                        className="group relative bg-[#fcfaf5] p-10 rounded-3xl border border-black/10 overflow-hidden hover:border-[#7c3aed]/40 transition-colors duration-500 hover:shadow-2xl hover:shadow-[#7c3aed]/5"
                    >
                        {/* Animated background gradient on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed]/0 to-[#7c3aed]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        <div className="relative z-10 border-b border-black/10 pb-6 mb-6">
                            <h3 className="text-2xl font-black text-black mb-2 tracking-tight uppercase">{type.category}</h3>
                            <p className="text-black/60 font-medium">{type.desc}</p>
                        </div>

                        <div className="flex flex-wrap gap-3 relative z-10">
                            {type.apps.map((app) => (
                                <span
                                    key={app}
                                    className="px-4 py-2 bg-white border border-black/10 rounded-full text-sm font-bold text-black/80 shadow-sm"
                                >
                                    {app}
                                </span>
                            ))}
                        </div>

                        {/* Python SDK Callout inline */}
                        {i === 3 && (
                            <div className="mt-8 pt-6 border-t border-black/10 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold shrink-0">Py</div>
                                <div>
                                    <h4 className="font-bold text-black text-sm">Python SDK Native</h4>
                                    <p className="text-xs text-black/60">Simple <code className="bg-black/5 px-1 rounded">store()</code> and <code className="bg-black/5 px-1 rounded">recall()</code> API.</p>
                                </div>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
