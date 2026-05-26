import { useState, useEffect } from "react";
import {
  Wifi,
  Shield,
  Clock,
  Snowflake,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: <Snowflake size={26} />,
    title: "AC Vehicles",
    desc: "Luxury air-conditioned vehicles for premium comfort.",
  },
  {
    icon: <Wifi size={26} />,
    title: "Free WiFi",
    desc: "Stay connected everywhere during your journey.",
  },
  {
    icon: <Shield size={26} />,
    title: "Safe Journey",
    desc: "Professional drivers and secure travel experience.",
  },
  {
    icon: <Clock size={26} />,
    title: "24/7 Support",
    desc: "Instant assistance anytime across India tours.",
  },
];

export default function Features() {
  // FAST-PACED AUTOMATIC ENGINE FOR CONTINUOUS ANIMATION
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % features.length);
    }, 1200); // 1.2 Seconds loop speed for premium fast look
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#07152f] py-20">
      
      {/* BACKGROUND DEEP GLOWS */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-400/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* BACKGROUND TECH GRID PATTERN */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* HEADER BLOCK */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-white/5 backdrop-blur-md mb-3.5 shadow-sm">
            <Sparkles size={11} className="text-blue-400 animate-pulse" />
            <span className="uppercase tracking-[4px] text-blue-400 font-bold text-[9px]">
              Premium Benefits
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Why Choose Us
          </h2>

          <div className="flex justify-center mt-4">
            <div className="w-16 h-[3.5px] rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400 shadow-sm"></div>
          </div>
        </div>

        {/* 4-COLUMN RESPONSIVE SEAMLESS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 items-stretch">
          {features.map((item, index) => {
            const isEffectActive = activeIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)} // Mouse lane par direct trigger switch
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] border backdrop-blur-xl p-6 duration-[350ms] ease-out box-border ${
                  isEffectActive
                    ? "-translate-y-2.5 border-cyan-400/60 bg-white/[0.08] shadow-[0_20px_50px_rgba(59,130,246,0.25)]"
                    : "border-white/10 bg-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
                }`}
              >
                
                {/* CONTINUOUS DARK BACKDROP LIGHT EFFECT (PEECHE WALI LIGHT) */}
                <div
                  className={`absolute inset-0 duration-500 ease-in-out pointer-events-none transition-all ${
                    isEffectActive ? "opacity-100 scale-110" : "opacity-0 scale-95"
                  }`}
                >
                  <div className="absolute -top-14 -left-14 w-36 h-36 bg-gradient-to-br from-blue-600/30 to-transparent blur-2xl rounded-full"></div>
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-tl from-cyan-500/35 via-blue-500/10 to-transparent blur-2xl rounded-full"></div>
                </div>

                {/* CONTINUOUS SHINE LINE INTEGRATION */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div
                    className={`absolute top-0 w-[70%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 ease-out transition-all duration-[750ms] ${
                      isEffectActive ? "left-[150%]" : "-left-[110%]"
                    }`}
                  ></div>
                </div>

                {/* CARD BODY CONTENT */}
                <div>
                  {/* ICON BLOCK WITH ROTATION ENGINE */}
                  <div className="relative z-10 flex items-center justify-between mb-5">
                    <div
                      className={`w-13 h-13 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-md transition-all duration-300 ${
                        isEffectActive
                          ? "scale-110 rotate-6 shadow-blue-500/40"
                          : "scale-100"
                      }`}
                    >
                      {item.icon}
                    </div>

                    <div
                      className={`w-6.5 h-6.5 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isEffectActive
                          ? "bg-white/10 border-cyan-400/40"
                          : "bg-white/5 border-white/5"
                      }`}
                    >
                      <ArrowUpRight
                        size={14}
                        className={`transition-all duration-300 ${
                          isEffectActive
                            ? "text-cyan-300 translate-x-0.5 -translate-y-0.5 opacity-100"
                            : "text-white/40 opacity-0"
                        }`}
                      />
                    </div>
                  </div>

                  {/* FEATURE TITLE */}
                  <h3
                    className={`relative z-10 text-[20px] font-black mb-2 tracking-tight duration-300 ${
                      isEffectActive ? "text-cyan-300" : "text-white"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* FEATURE DESCRIPTION */}
                  <p className="relative z-10 text-gray-300/90 leading-relaxed text-[13.5px] select-none">
                    {item.desc}
                  </p>
                </div>

                {/* BOTTOM AUTOMATIC STREAK INDICATOR LINE */}
                <div className="relative z-10 mt-5 w-full h-[2.5px] rounded-full bg-white/5 overflow-hidden shrink-0">
                  <div
                    className={`h-full bg-gradient-to-r from-blue-500 to-cyan-400 ease-out transition-all duration-500 ${
                      isEffectActive ? "w-full" : "w-0"
                    }`}
                  ></div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}