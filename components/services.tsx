"use client"

const services = [
  {
    title: "Жилое строительство",
    description: "Строительство частных домов и коттеджей под ключ",
    icon: "🏠",
  },
  {
    title: "Коммерческие проекты",
    description: "Офисные здания и торговые центры",
    icon: "🏢",
  },
  {
    title: "Реконструкция",
    description: "Капитальный ремонт и модернизация зданий",
    icon: "🔨",
  },
  {
    title: "Внутренняя отделка",
    description: "Профессиональная отделка и дизайн интерьеров",
    icon: "🎨",
  },
  {
    title: "Благоустройство",
    description: "Ландшафтный дизайн и благоустройство территорий",
    icon: "🌳",
  },
  {
    title: "Инжиниринг",
    description: "Проектирование и инженерные системы",
    icon: "📐",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-4 text-center text-primary">Наши услуги</h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Полный спектр строительных услуг для ваших проектов
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
