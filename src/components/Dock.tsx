"use client";

import { motion } from "framer-motion";
import { Home, Link, Clock, Database, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Dock() {
    const [activeSection, setActiveSection] = useState("hero");

    const items = [
        { icon: <Home size={20} />, label: "Home", id: "hero" },
        { icon: <Link size={20} />, label: "Connections", id: "connections" },
        { icon: <Clock size={20} />, label: "Time Travel", id: "time-travel" },
        { icon: <Database size={20} />, label: "Architecture", id: "architecture" },
        { icon: <Terminal size={20} />, label: "Open Source", id: "open-source" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = items.map(item => document.getElementById(item.id));

            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(items[i].id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Initial check
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            window.scrollTo({
                top: el.offsetTop,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 py-6 px-4 flex justify-center items-end pointer-events-none z-50">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                className="bg-[#111111]/90 backdrop-blur-xl rounded-[2rem] p-2 flex items-center gap-2 shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-white/10 pointer-events-auto"
            >
                {items.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => scrollTo(item.id)}
                            className={cn(
                                "group relative flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300",
                                isActive
                                    ? "bg-white/10 text-white"
                                    : "text-white/40 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <div className="relative z-10 transition-transform group-hover:scale-110">
                                {item.icon}
                            </div>

                            {isActive && (
                                <motion.div
                                    layoutId="activeDock"
                                    className="absolute inset-0 bg-white/10 rounded-2xl border border-white/5"
                                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                />
                            )}

                            {/* Tooltip */}
                            <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-black text-white text-xs py-1.5 px-3 rounded-lg whitespace-nowrap pointer-events-none drop-shadow-xl border border-white/10 translate-y-2 group-hover:translate-y-0 font-medium tracking-wide">
                                {item.label}
                            </div>
                        </button>
                    );
                })}
            </motion.div>
        </div>
    );
}
