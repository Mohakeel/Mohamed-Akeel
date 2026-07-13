export default function GradientMesh({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] animate-float rounded-full bg-accent-blue/20 blur-[120px]" />
      <div
        className="absolute top-1/3 -right-20 h-[380px] w-[380px] animate-float rounded-full bg-accent-purple/20 blur-[120px]"
        style={{ animationDelay: '-2s' }}
      />
      <div
        className="absolute bottom-0 left-10 h-[320px] w-[320px] animate-float rounded-full bg-accent-pink/10 blur-[120px]"
        style={{ animationDelay: '-4s' }}
      />
      {/* grid overlay for a technical feel */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black, transparent)',
        }}
      />
    </div>
  )
}
