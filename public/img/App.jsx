import React, { useState } from 'react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen((prev) => !prev)

  const handleNavClick = (href) => (event) => {
    event.preventDefault()
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setMenuOpen(false)
  }

  const navLinks = [
    { href: '#top', label: 'Главная' },
    { href: '#require', label: 'Со своим автомобилем' },
    { href: '#require', label: 'На автомобиле компании' },
    { href: '#require', label: 'Требования' },
    { href: '#contacts', label: 'Контакты' },
    { href: '#form', label: 'Оставить заявку' },
  ]

  return (
    <div
      className="min-h-screen bg-[url('/img/main_bg.jpg')] bg-cover bg-top text-white"
      id="top"
    >
      {/* NAVBAR */}
      <header className="bg-black/80 sticky top-0 z-20">
        <nav className="max-w-6xl mx-auto px-4 flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <img
              src="/img/Uber.png"
              alt="Uber logo"
              className="h-9 w-auto"
            />
            <span className="text-sm md:text-base font-medium">Uber Partners</span>
          </div>

          {/* Desktop menu */}
          <ul className="hidden md:flex items-center gap-6 text-xs uppercase tracking-wider">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={handleNavClick(link.href)}
                  className="hover:text-uberYellow transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Phone + button */}
          <div className="hidden md:flex items-center gap-6">
            <div className="text-right text-xs">
              <div className="text-white/70">Звоните нам ежедневно</div>
              <a href="tel:84957970988" className="text-lg font-bold">
                8 495 797 09 88
              </a>
            </div>
            <button className="rounded-full bg-uberYellow text-black text-xs font-semibold uppercase px-6 py-2 hover:bg-yellow-400 transition-colors">
              заказать звонок
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative z-30 w-8 h-8 flex flex-col justify-center gap-1.5"
            onClick={toggleMenu}
            aria-label="Открыть меню"
          >
            <span
              className={`h-[2px] w-full bg-white transition-transform ${
                menuOpen ? 'translate-y-[5px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-[2px] w-full bg-white transition-opacity ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-[2px] w-full bg-white transition-transform ${
                menuOpen ? '-translate-y-[5px] -rotate-45' : ''
              }`}
            />
          </button>
        </nav>

        {/* Mobile menu overlay */}
        <div
          className={`md:hidden fixed inset-0 bg-black/95 flex flex-col items-center justify-center gap-6 text-lg uppercase tracking-widest transition-opacity ${
            menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleNavClick(link.href)}
              className="hover:text-uberYellow transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="tel:84957970988" className="text-xl font-bold mt-4">
            8 495 797 09 88
          </a>
          <button className="rounded-full bg-uberYellow text-black text-xs font-semibold uppercase px-8 py-2 hover:bg-yellow-400 transition-colors">
            заказать звонок
          </button>
        </div>

        {/* Subheader */}
        <div className="bg-black/70">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <div className="text-xs text-white/70">Официальный партнер Uber в Москве</div>
            </div>
            <div className="flex md:hidden items-center justify-between w-full text-xs">
              <a href="tel:84957970988" className="text-base font-bold">
                8 495 797 09 88
              </a>
              <button className="rounded-full bg-uberYellow text-black font-semibold uppercase px-4 py-2">
                заказать звонок
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* PROMO */}
      <main>
        <section className="bg-[url('/img/main_bg.jpg')] bg-cover bg-top py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-2xl md:text-4xl font-black uppercase mb-4">
              компания uber partners!
            </h1>
            <h2 className="text-lg md:text-2xl font-bold uppercase mb-6 text-uberYellow">
              приглашаем водителей! на своем авто!
            </h2>
            <p className="text-sm md:text-base text-white/90 mb-10 leading-relaxed">
              Компания UBER динамически развивающаяся. Компания на рынке занимает лидирующее место
              среди таксомоторных компаний, Компания абсолютно прозрачная, вы можете контролировать
              все процессы у себя в личном кабинете. Бонусная система. Помимо выполненной работы по
              заказам, компания начисляет бонусы за пиковое время.
              <br />
              <br />
              Мы одни из партнеров и зарекомендовали себя как одна из лучших команд в городе Москве.
              Водители у нас зарабатывают от 80 000 до 120 000 в месяц.
            </p>
            <button className="rounded-full bg-uberYellow text-black font-semibold uppercase px-10 py-3 text-xs tracking-widest hover:bg-yellow-400 transition-colors">
              отправить заявку!
            </button>
          </div>
        </section>

        {/* REASONS */}
        <section className="bg-white text-black py-16" id="reasons">
          <div className="max-w-6xl mx-auto px-4">
            <div className="section-label text-center text-gray-500 mb-2">преимущества</div>
            <h2 className="section-title text-black mb-10">8 причин начать работать с нами</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Никаких наличных, оплата происходит автоматически',
                  text: 'Стоимость поездки оплачивается пассажиром с привязанной банковской карты...',
                },
                {
                  title: 'Комиссия 8% + БОНУСЫ',
                  text: 'У нас минимальная комиссия и мы выплачиваем бонусы за каждую поездку...',
                },
                {
                  title: 'Высокий доход с гарантированными выплатами',
                  text: 'Мы выплачиваем заработную плату на личную банковскую карту водителя...',
                },
                {
                  title: 'Работа в удобное время, никаких графиков',
                  text: 'Вы просто нажимаете кнопку выйти на линию для начала работы...',
                },
                {
                  title: 'Комфортное, прозрачное и простое подключение',
                  text: 'Мы подключаем дистанционно и бесплатно, Вам нет необходимости приезжать к нам...',
                },
                {
                  title: 'Всегда большое количество заказов',
                  text: 'Приложение показывает, где на данный момент больше всего заказов...',
                },
                {
                  title: 'Круглосуточная поддержка',
                  text: 'В Uber действует круглосуточная поддержка водителей по электронной почте...',
                },
                {
                  title: 'Без шашечек и наклеек',
                  text: 'Вам не нужно менять цвет, устанавливать «шашки» и обклеивать автомобиль...',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <img src="/img/Sticker.png" className="w-16 h-16" alt="Sticker" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MOBILE APP */}
        <section className="bg-[url('/img/mobile_bg.jpg')] bg-cover bg-center py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="section-label text-center mb-2">возможности</div>
            <h2 className="section-title mb-4">мобильное приложение Uber</h2>
            <p className="section-subtitle mb-10">
              Сделайте заказ, совершите поездку и оплатите её стоимость, используя свой мобильный
              телефон
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                'оформление заказа одним касанием',
                'надежная подача',
                'прозрачные цены',
                'безналичная оплата',
                'обратная связь',
                'разделить стоимость поездки',
              ].map((title, idx) => (
                <div
                  key={idx}
                  className="relative rounded-xl bg-black/70 border border-white/10 p-6 flex flex-col justify-between"
                >
                  <div className="uppercase text-sm font-semibold mb-6 text-center">{title}</div>
                  <button className="mx-auto w-10 h-10 rounded-full border border-uberYellow flex items-center justify-center text-2xl leading-none">
                    +
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHOICE */}
        <section className="relative bg-black py-16">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <div className="section-label mb-2 text-white/70">возможности</div>
            <h2 className="section-title mb-3">выбор - отличная штука!</h2>
            <p className="section-subtitle mb-8">
              Закажите автомобиль, который подходит вам по стилю и бюджету
            </p>

            <div className="flex justify-center mb-6">
              <div className="w-full max-w-xl aspect-[3/1.2] bg-gradient-to-r from-uberYellow/30 to-yellow-500/40 rounded-3xl flex items-center justify-center">
                <span className="text-3xl font-bold text-black/80">Uber Car</span>
              </div>
            </div>

            <p className="text-sm text-white/80">
              Машины на каждый день. <br />
              Лучше, быстрее и дешевле, чем такси.
            </p>
          </div>
        </section>

        {/* REQUIREMENTS */}
        <section className="bg-white text-black py-16" id="require">
          <div className="max-w-6xl mx-auto px-4">
            <div className="section-label text-center text-gray-500 mb-2">возможности</div>
            <h2 className="section-title text-black mb-10">условия и требования</h2>

            <div className="grid md:grid-cols-2 gap-8 text-sm leading-relaxed">
              <div className="space-y-3">
                <h3 className="font-bold uppercase">УСЛОВИЯ: со своим авто:</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Никаких взносов 0%!</li>
                  <li>Можем подключать удаленно без приезда в офис</li>
                  <li>ИП не требуется</li>
                  <li>Заказы распределяются без учета рейтинга ближайшим водителям</li>
                  <li>Работа только по безналичному расчёту</li>
                  <li>Деньги перечисляем на карту водителю или наличными в офисе</li>
                  <li>В день заработок составляет 7000–12000₽ + бонус 3000₽</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold uppercase">УСЛОВИЯ: на авто компании:</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Предоставляем авто без залога</li>
                  <li>Без ежедневных выплат по аренде</li>
                  <li>
                    Среда, пятница и суббота — работа на компанию, остальные дни вы работаете на
                    себя
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold uppercase text-red-600">ТРЕБОВАНИЯ:</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Наличие автомобиля без рекламы</li>
                  <li>Автомобиль не должен быть жёлтый и не с жёлтыми номерами</li>
                  <li>Машина не старше 3 лет</li>
                  <li>Стаж вождения не менее 3 лет</li>
                  <li>Устройство на Android 4.0 и выше</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold uppercase text-red-600">ДОКУМЕНТЫ:</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Права (2 стороны)</li>
                  <li>Паспорт (лицевая сторона)</li>
                  <li>СТС</li>
                  <li>Лицензия (если есть)</li>
                  <li>Номер телефона</li>
                  <li>Номер карты для перечисления денег (указать в письме)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* WORLD */}
        <section
          className="bg-[url('/img/world_bg.jpg')] bg-cover bg-center py-16"
          id="world"
        >
          <div className="max-w-6xl mx-auto px-4 text-center">
            <div className="section-label mb-2 text-white/80">города</div>
            <h2 className="section-title mb-3">по всему миру</h2>
            <p className="section-subtitle mb-6">Мы в вашем городе и по всему миру</p>
            <a
              href="#"
              className="uppercase text-xs tracking-[0.2em] text-uberYellow hover:text-yellow-300"
            >
              посмотреть все города
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-black border-t border-white/10 py-8" id="contacts">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Social icons */}
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook">
              <img src="/img/facebook.png" className="w-8 h-8" alt="Facebook" />
            </a>
            <a href="#" aria-label="Twitter">
              <img src="/img/twitter.png" className="w-8 h-8" alt="Twitter" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <img src="/img/linkedin.png" className="w-8 h-8" alt="LinkedIn" />
            </a>
            <a href="#" aria-label="Instagram">
              <img src="/img/instagram.png" className="w-8 h-8" alt="Instagram" />
            </a>
          </div>

          {/* Links */}
          <div className="text-center text-xs uppercase tracking-[0.2em] space-y-2">
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#top" className="hover:text-uberYellow">
                на главную
              </a>
              <a href="#world" className="hover:text-uberYellow">
                города
              </a>
              <a href="#reasons" className="hover:text-uberYellow">
                для водителей
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-white/70">
              <a href="#" className="hover:text-uberYellow">
                центр поддержки
              </a>
              <a href="#" className="hover:text-uberYellow">
                вакансии
              </a>
              <a href="#" className="hover:text-uberYellow">
                разработчики
              </a>
              <a href="#" className="hover:text-uberYellow">
                блог
              </a>
              <a href="#" className="hover:text-uberYellow">
                о нас
              </a>
            </div>
            <a href="#" className="block text-uberYellow">
              Русский
            </a>
          </div>

          {/* Store badges */}
          <div className="flex justify-center gap-4">
            <img
              src="/img/Links.png"
              alt="Download apps"
              className="h-8 md:h-10 object-contain"
            />
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App