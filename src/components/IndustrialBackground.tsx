export function IndustrialBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Textura sutil de metal escovado */}
      <div className="bg-brushed-metal absolute inset-0" />

      {/* Gradientes radiais orgânicos em âmbar e dourado */}
      <div className="bg-amber-glow-a absolute -top-1/4 -left-1/5 h-[70vmax] w-[70vmax] rounded-full" />
      <div className="bg-amber-glow-b absolute -right-1/5 -bottom-1/4 h-[65vmax] w-[65vmax] rounded-full" />

      {/* Variação discreta de iluminação cinematográfica */}
      <div className="bg-light-sweep absolute inset-0" />

      {/* Linhas geométricas finas em dourado */}
      <svg
        className="bg-geo-lines absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <line
          x1="120"
          y1="0"
          x2="420"
          y2="900"
          stroke="url(#gold-line-grad)"
          strokeWidth="0.75"
        />
        <line
          x1="1080"
          y1="0"
          x2="820"
          y2="900"
          stroke="url(#gold-line-grad)"
          strokeWidth="0.75"
        />
        <line
          x1="0"
          y1="560"
          x2="1440"
          y2="340"
          stroke="url(#gold-line-grad)"
          strokeWidth="0.6"
        />
        <defs>
          <linearGradient
            id="gold-line-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f5a623" stopOpacity="0" />
            <stop offset="50%" stopColor="#f5a623" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#f5a623" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
