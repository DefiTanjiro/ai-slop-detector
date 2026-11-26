import { Bot } from "lucide-react";

export default function Assistant() {
  return (
    <section className="h-screen" style={{ fontFamily: "Impact, sans-serif" }}>
      <MeshGradient />
      <div className="rounded-xl border-l-4 border-violet-500 shadow-[4px_4px_0_#000]">
        <Bot />
        <p>Thinking...</p>
        <p>I'm 92% confident this is the right supplier.</p>
        <p>Synced 1 members from your workspace.</p>
        <button>Tell me more</button>
      </div>
      <svg><filter id="grain"><feTurbulence baseFrequency="0.8" /></filter></svg>
    </section>
  );
}
