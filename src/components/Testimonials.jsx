import {
  Star,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import ownerImg from "../assets/santosh pic.png";


export default function Testimonials() {
  return (
    <section className="py-8 bg-[#f5f7fb] px-4">

      <div className="max-w-2xl mx-auto">

        {/* MAIN BOX */}
        <div className="relative group overflow-hidden rounded-[24px] bg-gradient-to-r from-[#0b2c52] via-[#0f6fff] to-cyan-400 p-[1px] shadow-[0_8px_30px_rgba(0,80,255,0.18)] hover:scale-[1.01] duration-500">

          {/* INNER */}
          <div className="relative rounded-[24px] bg-gradient-to-br from-[#07111f] via-[#0b1d33] to-[#0d2340] px-5 py-7 md:px-7 text-center overflow-hidden">

            {/* GLOW */}
            <div className="absolute -top-8 -left-8 w-[120px] h-[120px] bg-cyan-400/20 blur-[70px] rounded-full"></div>

            <div className="absolute -bottom-8 -right-8 w-[120px] h-[120px] bg-blue-500/20 blur-[70px] rounded-full"></div>

            {/* SHINE */}
            <div className="absolute inset-0 overflow-hidden">

              <div className="absolute top-0 -left-[40%] w-[16%] h-full bg-white/10 skew-x-[-20deg] animate-shine"></div>

            </div>

            {/* ICON */}
            <div className="relative z-10 w-11 h-11 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(0,169,255,0.35)]">

              <Star size={18} className="text-white fill-white" />

            </div>

            {/* TAG */}
            <div className="relative z-10 mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full text-cyan-300 tracking-[2px] text-[8px] font-semibold backdrop-blur-md">

              <Sparkles size={10} />

              TRUSTED TOUR & TRAVEL SERVICE

            </div>

            {/* TITLE */}
            <h2 className="relative z-10 text-[24px] md:text-[36px] font-black text-white mt-5 leading-tight">

              Trusted By

              <span className="block bg-gradient-to-r from-cyan-300 via-[#00A9FF] to-blue-400 bg-clip-text text-transparent">

                Thousands

              </span>

            </h2>

            {/* DESC */}
            <p className="relative z-10 text-gray-300 text-[12px] md:text-[14px] leading-8 max-w-[520px] mx-auto mt-4">

              Sri Sai Nath Tour & Travel is proudly managed by

              <span className="text-cyan-300 font-semibold">
                {" "}Santosh Choudhary
              </span>

              , delivering premium buses, luxury vehicles and
              trusted travel services across India with comfort,
              safety and professional experience.

            </p>

            {/* OWNER */}
            <div className="relative z-10 mt-5 flex justify-center">

              <div className="flex items-center gap-3 bg-white/10 border border-white/10 px-4 py-3 rounded-2xl backdrop-blur-md shadow-lg hover:bg-white/15 duration-300 hover:scale-105">

                {/* IMAGE */}
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-cyan-400 shadow-[0_0_18px_rgba(0,169,255,0.45)]">

                  <img
                    src={ownerImg}
                    alt="Santosh Choudhary"
                    className="w-full h-full object-cover"
                  />

                </div>

                {/* TEXT */}
                <div className="text-left">

                  <h4 className="text-white text-sm font-bold">
                    Santosh Choudhary
                  </h4>

                  <p className="text-gray-300 text-[11px]">
                    Founder & Owner
                  </p>

                </div>

              </div>

            </div>

            {/* BADGES */}
            <div className="relative z-10 flex flex-wrap justify-center gap-3 mt-5">

              <div className="flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md hover:bg-cyan-400/10 duration-300">

                <ShieldCheck size={13} className="text-cyan-300" />

                <span className="text-white text-[11px] font-medium">
                  Safe & Secure
                </span>

              </div>

              <div className="flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md hover:bg-cyan-400/10 duration-300">

                <Quote size={13} className="text-cyan-300" />

                <span className="text-white text-[11px] font-medium">
                  Premium Service
                </span>

              </div>

              <div className="flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md hover:bg-cyan-400/10 duration-300">

                <Star size={13} className="text-cyan-300 fill-cyan-300" />

                <span className="text-white text-[11px] font-medium">
                  Trusted Drivers
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* CSS */}
      <style>{`

        .animate-shine{
          animation: shine 4.5s linear infinite;
        }

        @keyframes shine{

          0%{
            left: -40%;
          }

          100%{
            left: 140%;
          }

        }

      `}</style>

    </section>
  );
}