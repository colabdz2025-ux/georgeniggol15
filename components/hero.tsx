export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background"
        style={{
          backgroundImage: "url(/placeholder.svg?height=1080&width=1920&query=construction site building)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">Надежное строительство</h1>
        <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto">
          Воплощаем ваши идеи в реальность. Профессиональное строительство и ремонт с гарантией качества
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-accent hover:bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors text-lg">
            Начать проект
          </button>
          <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-lg font-semibold transition-colors text-lg border border-white/50">
            Узнать больше
          </button>
        </div>
      </div>
    </section>
  )
}
