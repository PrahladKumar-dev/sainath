import {
  BusFront,
  Wifi,
  ShieldCheck,
  Headphones,
  MapPin,
  CalendarDays,
  Search,
  Car,
  BatteryCharging,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import heroImg from "../assets/hero-bg.png";

export default function Hero() {
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  // SYNCHRONIZED PREMIUM TYPING ENGINE
  const [typedText, setTypedText] = useState("");
  const fullText = "SRI SAI NATH";
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    let handleTyping = setTimeout(() => {
      if (!isDeleting) {
        // Character writing phase
        setTypedText(fullText.substring(0, typedText.length + 1));
        setTypingSpeed(120); 

        if (typedText === fullText) {
          // Holds the full text completely typed so users can read perfectly
          setTypingSpeed(3500); 
          setIsDeleting(true);
        }
      } else {
        // Character erasing phase
        setTypedText(fullText.substring(0, typedText.length - 1));
        setTypingSpeed(60); 

        if (typedText === "") {
          setIsDeleting(false);
          setTypingSpeed(600); // Elegant small rest pause before typing again
        }
      }
    }, typingSpeed);

    return () => clearTimeout(handleTyping);
  }, [typedText, isDeleting, typingSpeed]);

  // Derive status to show/hide the Tour & Travel line smoothly in sync
  const showSubText = typedText.length > 0;

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[620px] max-h-[1080px] flex items-stretch overflow-hidden bg-[#03101d]"
    >
      {/* BACKGROUND IMAGE BLOCK */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="hero"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* LIGHT DARK OVERLAYS */}
        <div className="absolute inset-0 bg-[#03101d]/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#03101d]/95 via-[#03101d]/45 to-transparent"></div>
      </div>

      {/* INNER WRAPPER */}
      <div className="relative z-10 w-full max-w-[1250px] mx-auto px-5 pt-[60px] pb-5 flex flex-col justify-between box-border h-full">
        
        {/* TOP PANEL: HEADING AND IDENTITY BRAND */}
        <div className="mt-4">
          {/* TOP BADGE */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/20 bg-white/10 backdrop-blur-xl">
            <BusFront size={14} className="text-cyan-300" />
            <span className="text-cyan-300 uppercase tracking-[3px] text-[9px] font-semibold">
              INDIA'S PREMIUM TOUR & TRAVEL SERVICE
            </span>
          </div>

          {/* MAIN TITLES WITH FULLY SYNCHRONIZED TYPING EFFECT */}
          <div className="mt-4 max-w-[750px]">
            <h1 className="text-[38px] sm:text-[52px] md:text-[68px] leading-[0.92] font-black tracking-tight text-white select-none">
              
              {/* Line 1: SRI SAI NATH */}
              <span className="inline-block relative min-h-[40px] sm:min-h-[60px] md:min-h-[75px] drop-shadow-[0_4px_15px_rgba(34,211,238,0.3)] bg-gradient-to-r from-white via-slate-100 to-cyan-100 bg-clip-text text-transparent transition-all duration-200">
                {typedText}
                {/* Custom Elegant Blinking Cursor */}
                <span className="inline-block ml-1 w-[3px] md:w-[5px] h-[32px] sm:h-[45px] md:h-[58px] bg-cyan-400 translate-y-[2px] sm:translate-y-[4px] animate-[pulse_0.8s_infinite]"></span>
              </span>
              
              {/* Premium Elegant Separator Line (Fades in/out smoothly in sync) */}
              <div 
                className={`w-24 h-[2px] bg-gradient-to-r from-cyan-400 via-sky-300 to-transparent my-3 rounded-full transition-all duration-500 ease-in-out ${
                  showSubText ? "opacity-90 translate-x-0" : "opacity-0 -translate-x-4"
                }`}
              ></div>
              
              {/* Line 2: TOUR & TRAVEL (Perfectly synced fade & slide) */}
              <span 
                className={`block text-[22px] sm:text-[30px] md:text-[36px] font-extrabold tracking-[6px] sm:tracking-[8px] text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-cyan-200 to-slate-300 uppercase drop-shadow-[0_2px_8px_rgba(34,211,238,0.3)] font-serif antialiased transition-all duration-700 ease-out ${
                  showSubText ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                }`}
              >
                Tour & Travel
              </span>
            </h1>
            
            <p className="mt-4 text-[14px] md:text-[15px] text-white/80 leading-relaxed max-w-[500px]">
              Luxury buses, comfortable cars and unforgettable travel experiences across India.
            </p>
          </div>
        </div>

        {/* BOTTOM PANEL: CENTERED, SLEEK & BOTTOM DOCKED */}
        <div className="w-full max-w-[1050px] mx-auto space-y-2 mt-auto flex flex-col items-center">
          
          {/* SEARCH BOX PANEL (THINNER & CENTERED) */}
          <div className="bg-white rounded-[14px] p-1 shadow-[0_10px_30px_rgba(0,0,0,0.45)] w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-1.5">
              
              {/* FROM */}
              <div className="flex items-center gap-2 bg-[#f5f5f5] rounded-[10px] px-2.5 py-1 border border-gray-100 h-11">
                <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <MapPin className="text-[#00A9FF]" size={14} />
                </div>
                <div className="w-full">
                  <p className="text-gray-400 text-[8px] font-bold uppercase tracking-wider leading-none mb-0.5">FROM</p>
                  <input
                    type="text"
                    placeholder="Delhi"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="bg-transparent outline-none text-[13px] font-black text-[#07152f] w-full p-0 h-4 leading-none"
                  />
                </div>
              </div>

              {/* TO */}
              <div className="flex items-center gap-2 bg-[#f5f5f5] rounded-[10px] px-2.5 py-1 border border-gray-100 h-11">
                <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <MapPin className="text-[#00A9FF]" size={14} />
                </div>
                <div className="w-full">
                  <p className="text-gray-400 text-[8px] font-bold uppercase tracking-wider leading-none mb-0.5">TO</p>
                  <input
                    type="text"
                    placeholder="Patna"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="bg-transparent outline-none text-[13px] font-black text-[#07152f] w-full p-0 h-4 leading-none"
                  />
                </div>
              </div>

              {/* DATE */}
              <div className="flex items-center gap-2 bg-[#f5f5f5] rounded-[10px] px-2.5 py-1 border border-gray-100 h-11">
                <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <CalendarDays className="text-[#00A9FF]" size={14} />
                </div>
                <div className="w-full">
                  <p className="text-gray-400 text-[8px] font-bold uppercase tracking-wider leading-none mb-0.5">DATE</p>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-transparent outline-none text-[13px] font-black text-[#07152f] w-full p-0 h-4 leading-none"
                  />
                </div>
              </div>

              {/* SEARCH BUTTON */}
              <button
                onClick={() =>
                  navigate("/search-results", {
                    state: { from, to, date },
                  })
                }
                className="rounded-[10px] bg-gradient-to-r from-[#ff2d5e] to-[#ff5b7f] hover:brightness-105 active:scale-[0.99] duration-200 text-white font-black text-[14px] flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(255,45,94,0.3)] h-11 md:h-full cursor-pointer"
              >
                <Search size={16} />
                Search Buses
              </button>
            </div>
          </div>

          {/* FEATURES UTILITY BAR (THINNER & ALIGNED PERFECTLY) */}
          <div className="rounded-[14px] overflow-hidden border border-cyan-400/10 bg-[#041a30]/75 backdrop-blur-md w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 divide-x divide-white/5">
              <Feature icon={<BusFront size={14} />} title="Luxury Buses" desc="Comfortable" />
              <Feature icon={<Car size={14} />} title="Premium Cars" desc="Luxury Ride" />
              <Feature icon={<Wifi size={14} />} title="Free WiFi" desc="Stay Connected" />
              <Feature icon={<BatteryCharging size={14} />} title="Charging" desc="Every Seat" />
              <Feature icon={<Headphones size={14} />} title="24/7 Support" desc="Always Here" />
              <Feature icon={<ShieldCheck size={14} />} title="Safe Travel" desc="Secure Journey" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

/* SLEEK & COMPACT SUB-FEATURE COMPONENT */
function Feature({ icon, title, desc }) {
  return (
    <div className="group px-2 py-1 hover:bg-white/5 duration-200 flex flex-col items-center text-center sm:items-start sm:text-left">
      <div className="w-5 h-5 rounded-md bg-[#0b2a4d] flex items-center justify-center text-[#00A9FF] mb-0.5 group-hover:scale-105 duration-200 shrink-0">
        {icon}
      </div>
      <h3 className="text-white text-[11px] font-bold whitespace-nowrap leading-tight">
        {title}
      </h3>
      <p className="text-gray-400 text-[9px] whitespace-nowrap leading-none mt-0.5">
        {desc}
      </p>
    </div>
  );
}