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

      {/* Vinheta para dar profundidade e focar o conteúdo */}
      <div className="bg-vignette absolute inset-0" />
    </div>
  )
}
