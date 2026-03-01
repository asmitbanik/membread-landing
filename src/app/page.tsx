import { Hero } from "@/components/Hero";
import { Connections } from "@/components/Connections";
import { TimeTravel } from "@/components/TimeTravel";
import { Architecture } from "@/components/Architecture";
import { Footer } from "@/components/Footer";
import { Dock } from "@/components/Dock";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-[#7c3aed]/20 selection:text-[#7c3aed] scroll-smooth">
      {/* Subtle Grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.4] z-50 mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>

      <Hero />
      <Connections />
      <TimeTravel />
      <Architecture />
      <Footer />
      <Dock />
    </main>
  );
}
