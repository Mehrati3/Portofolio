export default function PulseDivider() {
  const trace =
    "M0,30 L70,30 L95,30 L105,8 L115,52 L123,16 L132,44 L140,30 L380,30 L405,30 L413,17 L421,30 L660,30 L685,30 L695,8 L705,52 L713,16 L722,44 L730,30 L1000,30";

  return (
    <div className="relative w-full bg-bg-dark py-1 overflow-hidden border-b border-white/5">
      <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className="w-full h-12 structural-pulse">
        <path d={trace} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
        <path
          d={trace}
          fill="none"
          stroke="var(--color-accent-lime)"
          strokeWidth="2"
          strokeDasharray="60 640"
          className="pulse-sweep"
        />
      </svg>
    </div>
  );
}