import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-[999]">

      {/* GLASS NAVBAR */}
      <div className="bg-[#04111f]/75 backdrop-blur-xl border-b border-cyan-400/10 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">

        <div className="max-w-[1280px] mx-auto px-5">

          <div className="h-[78px] flex items-center justify-between">

            {/* LOGO */}
            <a
              href="#home"
              className="group flex items-center gap-2"
            >
              <div className="leading-none">

                <h1 className="text-[20px] md:text-[32px] font-black tracking-tight text-white">

                  <span className="duration-300">
                    SRI SAI
                  </span>{" "}

                  <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                    NATH
                  </span>

                </h1>

                <p className="text-[10px] tracking-[4px] text-cyan-300/80 uppercase mt-1 font-semibold">
                  Tour & Travel
                </p>

              </div>
            </a>

            {/* DESKTOP MENU */}
            <nav className="hidden md:flex items-center gap-10">

              <NavLink title="Home" link="#home" />

              <NavLink title="Services" link="#services" />

              <NavLink title="Destinations" link="#tours" />

              <NavLink title="Premium Collections" link="#gallery" />

              <NavLink title="Contact" link="#contact" />

            </nav>

            {/* RIGHT BUTTON */}
            <div className="hidden md:flex items-center gap-4">

            

              {/* BUTTON */}
              <a
                href="#contact"
                className="group relative overflow-hidden bg-gradient-to-r from-[#FFC107] to-[#ffcf33] hover:scale-105 px-7 py-3 rounded-full text-black font-bold shadow-[0_10px_35px_rgba(255,193,7,0.4)] transition-all duration-300"
              >

                <span className="relative z-10">
                  Book Now
                </span>

                <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-white/30 duration-300"></div>

              </a>

            </div>

            {/* MOBILE MENU BTN */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-11 h-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>

        </div>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open
            ? "max-h-[400px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div className="bg-[#071827]/95 backdrop-blur-xl border-b border-white/10 px-6 py-5 flex flex-col gap-5">

          <MobileNav title="Home" link="#home" />

          <MobileNav title="Services" link="#services" />

          <MobileNav title="Destinations" link="#tours" />

          <MobileNav title="Premium Collections" link="#gallery" />

          <MobileNav title="Contact" link="#contact" />

          <a
            href="#contact"
            className="mt-2 bg-gradient-to-r from-[#FFC107] to-[#ffcf33] py-3 rounded-full text-center text-black font-bold shadow-lg"
          >
            Book Now
          </a>

        </div>

      </div>

    </header>
  );
}

/* DESKTOP LINK */
function NavLink({ title, link }) {
  return (
    <a
      href={link}
      className="relative text-[16px] font-semibold text-white/85 hover:text-cyan-300 transition-all duration-300 group"
    >
      {title}

      <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-cyan-300 to-blue-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
    </a>
  );
}

/* MOBILE LINK */
function MobileNav({ title, link }) {
  return (
    <a
      href={link}
      className="text-white/90 hover:text-cyan-300 text-[17px] font-semibold transition-all"
    >
      {title}
    </a>
  );
}