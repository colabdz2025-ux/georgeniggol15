export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">BuildCraft</h3>
            <p className="opacity-90">Профессиональное строительство и ремонт</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2 opacity-90">
              <li>
                <a href="#services" className="hover:opacity-100 transition-opacity">
                  Строительство
                </a>
              </li>
              <li>
                <a href="#services" className="hover:opacity-100 transition-opacity">
                  Ремонт
                </a>
              </li>
              <li>
                <a href="#services" className="hover:opacity-100 transition-opacity">
                  Отделка
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2 opacity-90">
              <li>
                <a href="#portfolio" className="hover:opacity-100 transition-opacity">
                  Портфолио
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:opacity-100 transition-opacity">
                  Контакты
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <p className="opacity-90">+7 (999) 999-99-99</p>
            <p className="opacity-90">info@buildcraft.ru</p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-90">
          <p>&copy; {currentYear} BuildCraft. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
