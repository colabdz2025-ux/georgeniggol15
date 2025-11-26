"use client"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">BC</span>
          </div>
          <span className="text-xl font-bold text-primary">BuildCraft</span>
        </div>
        <nav className="hidden md:flex gap-8">
          <a href="#services" className="text-foreground hover:text-primary transition-colors">
            Услуги
          </a>
          <a href="#portfolio" className="text-foreground hover:text-primary transition-colors">
            Портфолио
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors">
            Контакты
          </a>
        </nav>
        <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-accent transition-colors">
          Связаться
        </button>
      </div>
    </header>
  )
}
