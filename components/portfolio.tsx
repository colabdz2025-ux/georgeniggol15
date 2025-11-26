"use client"

const projects = [
  {
    title: "Современный коттедж",
    category: "Жилое строительство",
    image: "/modern-cottage-house.jpg",
  },
  {
    title: "Бизнес центр",
    category: "Коммерческие проекты",
    image: "/modern-office-building.png",
  },
  {
    title: "Квартирный ремонт",
    category: "Внутренняя отделка",
    image: "/modern-apartment-interior.png",
  },
  {
    title: "Загородный участок",
    category: "Благоустройство",
    image: "/landscape-design-garden.jpg",
  },
  {
    title: "Реставрация здания",
    category: "Реконструкция",
    image: "/building-restoration.jpg",
  },
  {
    title: "Торговый центр",
    category: "Коммерческие проекты",
    image: "/modern-shopping-mall.png",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-4 text-center text-primary">Портфолио</h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">Примеры завершенных проектов</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="group relative overflow-hidden rounded-xl bg-muted h-64 cursor-pointer">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <p className="text-sm font-semibold text-accent mb-2">{project.category}</p>
                <h3 className="text-xl font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
