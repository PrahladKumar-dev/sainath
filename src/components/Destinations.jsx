import { useState, useEffect } from "react";
import {
  Mountain,
  Building2,
  Trees,
  Camera,
  Plane,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import shirdiImg from "../assets/shirdi.png";
import kashmirImg from "../assets/kashmir.png";
import manaliImg from "../assets/manali.png";
import ayodhyaImg from "../assets/ayodhya.png";
import vaishnoImg from "../assets/vaishno devi.png";

const places = [
  {
    name: "Shirdi",
    image: shirdiImg,
    icon: <Building2 size={15} />,
    desc: "Sai Baba temple destination.",
  },
  {
    name: "Kashmir",
    image: kashmirImg,
    icon: <Mountain size={15} />,
    desc: "Beautiful snowy valleys.",
  },
  {
    name: "Manali",
    image: manaliImg,
    icon: <Trees size={15} />,
    desc: "Adventure hills & nature.",
  },
  {
    name: "Ayodhya",
    image: ayodhyaImg,
    icon: <Building2 size={15} />,
    desc: "Famous Ram Mandir tour.",
  },
  {
    name: "Vaishno Devi",
    image: vaishnoImg,
    icon: <Plane size={15} />,
    desc: "Sacred pilgrimage yatra.",
  },
];

export default function Destinations() {
  // FAST-PACED AUTOMATIC ENGINE
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % places.length);
    }, 1600); // 1.6 Seconds for premium fast speed
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="tours"
      className="relative py-20 bg-[#f4f8fc] overflow-hidden"
    >
      {/* BRAND GLOW BACKDROPS */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-400/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-[1580px] mx-auto px-4">
        
        {/* TOP BADGE */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-200/60 bg-white shadow-sm">
            <Sparkles size={12} className="text-cyan-500 animate-spin [animation-duration:4s]" />
            <span className="text-cyan-600 uppercase tracking-[4px] font-bold text-[9px]">
              Explore India
            </span>
          </div>
        </div>

        {/* MAIN HEADING */}
        <h2 className="text-[32px] md:text-[46px] font-black text-center text-[#07152f] mt-4 tracking-tight leading-none">
          Popular{" "}
          <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">
            Destinations
          </span>
        </h2>

        {/* DECORATIVE SEPARATOR */}
        <div className="flex justify-center mt-3 mb-10">
          <div className="w-14 h-[3px] rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400 shadow-sm"></div>
        </div>

        {/* STRICT 1-LINE 5-COLUMN GRID */}
        <div className="grid grid-cols-5 gap-2.5 sm:gap-4 items-stretch w-full overflow-x-auto pb-4 scrollbar-none">
          {places.map((place, index) => {
            const isEffectActive = activeIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[18px] sm:rounded-[22px] bg-white border duration-[400ms] ease-out box-border min-w-[140px] sm:min-w-0 ${
                  isEffectActive
                    ? "-translate-y-2.5 border-blue-400/80 shadow-[0_20px_45px_rgba(37,99,235,0.16)] bg-gradient-to-b from-white to-blue-50/20"
                    : "border-slate-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
                }`}
              >
                
                {/* DYNAMIC BACKDROP LIGHT NEON EFFECT - AB YEH KAFI DARK AUR VISIBLE HAI */}
                <div
                  className={`absolute inset-0 duration-500 ease-in-out pointer-events-none transition-all ${
                    isEffectActive ? "opacity-100 scale-110" : "opacity-0 scale-95"
                  }`}
                >
                  {/* Top-Left Deep Blue Glow */}
                  <div className="absolute -top-10 -left-10 w-36 h-36 bg-gradient-to-br from-blue-600/35 to-blue-500/10 blur-2xl rounded-full"></div>
                  {/* Bottom-Right Intense Cyan Glow */}
                  <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-gradient-to-tr from-cyan-500/40 via-sky-400/20 to-transparent blur-2xl rounded-full"></div>
                </div>

                {/* FAST AUTOMATIC LUXURY SHINE INTERACTION */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div
                    className={`absolute top-0 w-[70%] h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 ease-out transition-all duration-[800ms] ${
                      isEffectActive ? "left-[150%]" : "-left-[110%]"
                    }`}
                  ></div>
                </div>

                {/* IMAGES CONTEXT WITH SHARP FOCUS */}
                <div className="relative overflow-hidden aspect-[4/3] w-full shrink-0">
                  <img
                    src={place.image}
                    alt={place.name}
                    className={`h-full w-full object-cover ease-out duration-500 ${
                      isEffectActive ? "scale-105 brightness-[1.03]" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"></div>
                </div>

                {/* METADATA CONTENT BOX */}
                <div className="relative z-10 p-2.5 sm:p-4 flex flex-col flex-grow justify-between">
                  <div>
                    {/* DYNAMIC ICONS & CONTROLS */}
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div
                        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-md transition-all duration-300 ${
                          isEffectActive ? "scale-110 rotate-6 shadow-blue-500/40" : "scale-100"
                        }`}
                      >
                        {place.icon}
                      </div>
                      <div
                        className={`w-5 h-5 sm:w-6.5 sm:h-6.5 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          isEffectActive
                            ? "bg-blue-50 border-blue-200"
                            : "bg-slate-50 border-slate-100"
                        }`}
                      >
                        <ArrowUpRight
                          size={11}
                          className={`transition-transform duration-300 ${
                            isEffectActive
                              ? "text-blue-600 translate-x-0.5 -translate-y-0.5"
                              : "text-slate-400"
                          }`}
                        />
                      </div>
                    </div>

                    {/* COMPACT STABLE TITLE */}
                    <h3
                      className={`text-[13px] sm:text-[16px] font-black mb-0.5 tracking-tight duration-200 truncate ${
                        isEffectActive ? "text-blue-600 drop-shadow-sm" : "text-[#07152f]"
                      }`}
                    >
                      {place.name}
                    </h3>

                    {/* MICRO TEXT FOR PREVENTING OVERFLOW */}
                    <p className="text-gray-400 text-[10px] sm:text-[12px] leading-tight sm:leading-relaxed line-clamp-2 select-none">
                      {place.desc}
                    </p>
                  </div>

                  {/* FILLING BOTTOM STREAK LINE */}
                  <div className="mt-3 w-full h-[2px] rounded-full bg-slate-100 overflow-hidden shrink-0">
                    <div
                      className={`h-full bg-gradient-to-r from-blue-500 to-cyan-400 ease-out transition-all duration-500 ${
                        isEffectActive ? "w-full" : "w-0"
                      }`}
                    ></div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}