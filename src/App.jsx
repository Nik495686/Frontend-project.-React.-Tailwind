import React, { useState } from "react";

const navLinks = [
  { href: "#top", label: "Главная" },
  { href: "#car-require", label: "Со своим автомобилем" },
  { href: "#company-require", label: "На автомобиле компании" },
  { href: "#require", label: "Требования" },
  { href: "#contacts", label: "Контакты" },
];

const reasons = [
  { img: "/img/Money.png" },
  { img: "/img/Bonus.png" },
  { img: "/img/Pay.png" },
  { img: "/img/Comfort.png" },
  { img: "/img/Order.png" },
  { img: "/img/Support.png" },
  { img: "/img/Work_schedule.png" },
  { img: "/img/Sticker.png" },
];

const reasonsText = [
  "Никаких наличных — оплата автоматически",
  "Комиссия 8% + БОНУСЫ",
  "Высокий доход и гарантированные выплаты",
  "Гибкий график",
  "Простое подключение",
  "Много заказов",
  "Круглосуточная поддержка",
  "Без наклеек и шашек",
];

const appCards = [
  { title: "оформление заказа одним касанием", img: "/img/Card1.png" },
  { title: "надежная подача", img: "/img/Card2.png" },
  { title: "прозрачные цены", img: "/img/Card3.png" },
  { title: "безналичная оплата", img: "/img/Card4.png" },
  { title: "обратная связь", img: "/img/Card5.png" },
  { title: "разделить стоимость поездки", img: "/img/Card6.png" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleNavClick = (href) => (e) => {
    e.preventDefault();
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-black text-white overflow-x-hidden"
    >
      {/* HEADER */}
      <header className="bg-black sticky top-0 z-30 shadow-lg">
        <nav className="max-w-6xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between gap-10">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <img src="/img/Uber.png" className="h-12 w-auto" alt="Uber logo" />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-xs uppercase tracking-wider">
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

          {/* Phone block — FIXED */}
          <div className="hidden md:flex items-center gap-10 flex-shrink-0">
            <div className="text-xs text-right whitespace-nowrap flex-shrink-0">
              <div className="text-white/60">Звоните нам ежедневно</div>
              <a
                href="tel:84957970988"
                className="text-lg font-bold leading-none whitespace-nowrap block"
              >
                8 495 797 09 88
              </a>
            </div>

            <button className="rounded-full bg-uberYellow text-black text-xs px-6 py-2 font-semibold uppercase whitespace-nowrap hover:bg-yellow-400 transition">
              заказать звонок
            </button>
          </div>

          {/* Burger */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col items-center justify-center gap-1.5 w-9 h-9 z-50"
          >
            <span
              className={`block h-[3px] w-full bg-white transition-transform duration-300 ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            ></span>
            <span
              className={`block h-[3px] w-full bg-white transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`block h-[3px] w-full bg-white transition-transform duration-300 ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            ></span>
          </button>
        </nav>

        {/* Overlay */}
        <div
          onClick={toggleMenu}
          className={`md:hidden fixed inset-0 bg-black/60 z-20 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        ></div>

        {/* Sidebar */}
        <div
          className={`md:hidden fixed top-0 right-0 w-[70%] h-full bg-black/95 z-30 flex flex-col items-center justify-center gap-8 text-lg uppercase transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleNavClick(link.href)}
              className="hover:text-uberYellow"
            >
              {link.label}
            </a>
          ))}

          <a href="tel:84957970988" className="text-xl font-bold">
            8 495 797 09 88
          </a>

          <button className="rounded-full bg-uberYellow text-black text-xs px-8 py-2 uppercase">
            заказать звонок
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main>
        {/* PROMO */}
        <section
          id="promo"
          className="bg-[url('/img/uber_bg.jpg')] bg-cover bg-center pt-24 pb-20 text-center"
        >
          <div className="max-w-5xl mx-auto px-4">
            <h1 className="text-3xl md:text-5xl font-black uppercase mb-4">
              компания uber partners!
            </h1>
            <h2 className="text-xl md:text-3xl font-bold uppercase text-uberYellow mb-8">
              приглашаем водителей! на своем авто!
            </h2>

            <p className="text-sm md:text-base text-white/90 mb-10 leading-relaxed">
              Компания UBER динамически развивается…
            </p>

            <button className="rounded-full bg-uberYellow text-black font-semibold px-10 py-3 uppercase hover:bg-yellow-400">
              отправить заявку!
            </button>
          </div>
        </section>

        {/* REASONS */}
        <section className="bg-white text-black py-16" id="reasons">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-center text-3xl font-bold mb-10">
              8 причин начать работать с нами
            </h2>

            <div className="grid md:grid-cols-2 gap-10">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-[#a6cdd9] flex items-center justify-center">
                    <img
                      src={reason.img}
                      alt=""
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <p className="font-medium">{reasonsText[idx]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPANY SECTION */}
        <section className="bg-white py-16 text-center" id="company-require">
          <div className="relative flex justify-center mb-10">
            <div className="absolute inset-0 flex justify-center -z-10">
              <div className="w-[500px] h-[500px] bg-[#b7dce7] rounded-full opacity-80"></div>
            </div>
            <img
              src="/img/Car.png"
              alt="company car"
              className="w-full max-w-xl"
            />
          </div>
          <p className="text-gray-700">Транспорт компании</p>
        </section>

        {/* WORLD */}
        <section
          id="world"
          className="bg-[url('/img/world_bg.jpg')] bg-cover bg-center py-16 text-center"
        >
          <h2 className="text-3xl font-bold mb-3">По всему миру</h2>
          <p className="text-white/80 mb-6">
            Мы в вашем городе и по всему миру
          </p>
          <a className="text-uberYellow uppercase tracking-[0.2em]">
            посмотреть все города
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contacts" className="bg-black border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-8">
          <div className="flex gap-4">
            <img src="/img/facebook.png" className="w-8" />
            <img src="/img/twitter.png" className="w-8" />
            <img src="/img/linkedin.png" className="w-8" />
            <img src="/img/instagram.png" className="w-8" />
          </div>

          <div className="text-center text-xs uppercase tracking-widest space-y-2">
            <div className="flex gap-4 justify-center">
              <a>на главную</a>
              <a>города</a>
              <a>для водителей</a>
            </div>

            <div className="flex gap-4 justify-center text-white/70">
              <a>центр поддержки</a>
              <a>вакансии</a>
              <a>разработчики</a>
              <a>блог</a>
              <a>о нас</a>
            </div>
          </div>

          <img src="/img/Links.png" className="h-12" />
        </div>
      </footer>
    </div>
  );
}

export default App;
