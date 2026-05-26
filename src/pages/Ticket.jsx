import {
  Bus,
  CalendarDays,
  Clock3,
  Download,
  MapPin,
  ShieldCheck,
  Wifi,
  Snowflake,
  BatteryCharging,
  Users,
  Armchair,
} from "lucide-react";

import { useLocation } from "react-router-dom";

import busImg from "../assets/bus1.png";
import heroBg from "../assets/hero-bg.png";

export default function Ticket() {

  const location = useLocation();

  const {
    bus,
    from,
    to,
    date,
    seats,
  } = location.state || {};

  const selectedSeats = seats || [];

  return (

    <div className="w-full min-h-screen bg-[#020f1f] flex items-center justify-center p-2 select-none font-sans box-border text-[11px]">

      {/* MAIN TICKET */}
      <div className="relative z-10 w-full max-w-[680px] flex rounded-xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.6)] bg-white h-[260px] border border-white/5">

        {/* LEFT */}
        <div className="relative flex-1 flex flex-col justify-between h-full bg-white min-w-0">

          {/* TOP HERO */}
          <div className="relative bg-[#06215c] px-4 py-2 overflow-hidden rounded-br-[18px] h-[135px] flex flex-col justify-between shrink-0">

            {/* BG IMAGE */}
            <div className="absolute inset-0 w-full h-full z-0">

              <img
                src={busImg}
                alt="Premium Bus Background"
                className="w-full h-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#03143a] via-[#03143a]/75 to-[#03143a]/10"></div>

            </div>

            {/* HEADER */}
            <div className="relative z-10 flex justify-between items-center">

              <div className="flex items-center gap-1.5">

                <div className="w-5 h-5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center overflow-hidden shrink-0">

                  <img
                    src={heroBg}
                    alt=""
                    className="w-full h-full object-cover"
                  />

                </div>

                <div>

                  <h1 className="text-[13px] font-black tracking-tight text-white leading-none">

                    SRI SAI NATH

                  </h1>

                  <p className="text-cyan-300 tracking-[1.5px] uppercase text-[5.5px] font-bold opacity-90 leading-none mt-0.5">

                    Tour and Travel

                  </p>

                  {/* BUS NAME */}
                  <p className="text-cyan-300 text-[7px] font-bold mt-1">

                    {bus?.name}

                  </p>

                </div>

              </div>

              <p className="text-white/50 italic text-[7.5px] font-medium tracking-wide hidden sm:block">

                Safar Aapka... Zimmedari Hamari...

              </p>

            </div>

            {/* FEATURES */}
            <div className="relative z-10 grid grid-cols-6 gap-0.5 border-t border-white/10 pt-1.5 pb-0.5">

              <Feature icon={<Armchair size={9} />} title="Luxury" />

              <Feature icon={<Snowflake size={9} />} title="AC Coach" />

              <Feature icon={<Wifi size={9} />} title="Wi-Fi" />

              <Feature icon={<BatteryCharging size={9} />} title="Charging" />

              <Feature icon={<ShieldCheck size={9} />} title="Secure" />

              <Feature icon={<Users size={9} />} title="Staff" />

            </div>

          </div>

          {/* BOTTOM PANEL */}
          <div className="relative z-10 bg-white px-4 py-2 flex-1 flex flex-col justify-center h-[125px]">

            {/* ROUTE */}
            <div className="grid grid-cols-7 items-center">

              {/* FROM */}
              <div className="col-span-2">

                <div className="flex items-center gap-0.5 text-[#0a3386]/80">

                  <MapPin size={9} className="shrink-0" />

                  <p className="text-[6.5px] font-bold uppercase tracking-wider">

                    From

                  </p>

                </div>

                <h2 className="text-[14px] font-black text-[#04194b] tracking-tight leading-none mt-0.5">

                  {from || "Delhi"}

                </h2>

                <p className="text-gray-400 text-[7.5px] font-medium truncate mt-0.5">

                  India

                </p>

              </div>

              {/* CENTER */}
              <div className="col-span-3 flex items-center justify-center gap-1 px-1">

                <div className="flex-1 border-t border-dashed border-gray-300"></div>

                <div className="w-4.5 h-4.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_1.5px_4px_rgba(6,33,134,0.15)] shrink-0">

                  <Bus size={8} className="text-white" />

                </div>

                <div className="flex-1 border-t border-dashed border-gray-300"></div>

              </div>

              {/* TO */}
              <div className="col-span-2 text-right">

                <div className="flex items-center justify-end gap-0.5 text-[#0a3386]/80">

                  <p className="text-[6.5px] font-bold uppercase tracking-wider">

                    To

                  </p>

                  <MapPin size={9} className="shrink-0" />

                </div>

                <h2 className="text-[14px] font-black text-[#04194b] tracking-tight leading-none mt-0.5">

                  {to || "Patna"}

                </h2>

                <p className="text-gray-400 text-[7.5px] font-medium truncate mt-0.5">

                  India

                </p>

              </div>

            </div>

            {/* INFO */}
            <div className="mt-2 grid grid-cols-4 border-t border-gray-100 pt-1.5 gap-0.5">

              <Info
                icon={<Clock3 size={9} />}
                title="TIME"
                value="08:30 AM"
              />

              <Info
                icon={<Armchair size={9} />}
                title="SEAT NO."
                value={
                  selectedSeats.length > 0
                    ? selectedSeats.join(", ")
                    : "None"
                }
              />

              <Info
                icon={<Bus size={9} />}
                title="BUS TYPE"
                value={bus?.type || "AC Sleeper"}
              />

              <Info
                icon={<CalendarDays size={9} />}
                title="DATE"
                value={date || "26-05-2026"}
              />

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative w-[155px] bg-gradient-to-b from-[#0a3386] to-[#03133a] overflow-hidden text-white flex flex-col justify-between p-2.5 border-l border-dashed border-white/20 h-full shrink-0">

          {/* HEADER */}
          <div className="text-center relative z-10">

            <h2 className="text-[10px] font-black tracking-tight uppercase leading-none">

              SRI SAI NATH

            </h2>

            <p className="text-[5px] tracking-[1px] uppercase text-cyan-300 font-bold mt-0.5 opacity-80 leading-none">

              Tour & Travel

            </p>

            <div className="inline-block mt-1 bg-white/10 backdrop-blur-sm text-white border border-white/10 rounded px-1.5 py-0.5 text-[5.5px] font-bold uppercase tracking-wider scale-90">

              🎫 BUS TICKET

            </div>

          </div>

          {/* QR */}
          <div className="my-1 flex flex-col items-center relative z-10">

            <div className="bg-white p-1 rounded shadow-sm inline-block">

              <div className="grid grid-cols-8 gap-0.5 bg-white">

                {Array.from({ length: 64 }).map((_, i) => (

                  <div
                    key={i}
                    className={`w-1 h-1 rounded-[0.5px] ${
                      (i * 9 + 23) % 3 === 0 ||
                      (i % 4 === 0 && i > 15)
                        ? "bg-black"
                        : "bg-white"
                    }`}
                  ></div>

                ))}

              </div>

            </div>

            <div className="mt-0.5 text-center">

              <p className="text-[5.5px] text-cyan-200/50 font-semibold tracking-wider leading-none">

                PNR NO.

              </p>

              <h4 className="text-[8px] font-black tracking-wider text-white mt-0.5 leading-none">

                SSN12345678

              </h4>

            </div>

          </div>

          {/* DETAILS */}
          <div className="border-t border-white/10 pt-1 space-y-0.5 relative z-10 text-[7.5px]">

            <div className="flex justify-between items-center">

              <span className="text-cyan-200/50 font-medium">
                Passenger
              </span>

              <span className="font-bold text-white truncate max-w-[65px]">
                Prahlad Kumar
              </span>

            </div>

            <div className="flex justify-between items-center">

              <span className="text-cyan-200/50 font-medium">
                Boarding
              </span>

              <span className="font-bold text-white truncate max-w-[65px]">
                {from || "Delhi"}
              </span>

            </div>

            <div className="flex justify-between items-center">

              <span className="text-cyan-200/50 font-medium">
                Amount
              </span>

              <span className="font-bold text-cyan-300">

                ₹
                {(bus?.price || 0) *
                  selectedSeats.length}

              </span>

            </div>

          </div>

          {/* BUTTON */}
          <div className="mt-1 text-center border-t border-white/10 pt-1 relative z-10">

            <p className="text-[6.5px] italic font-medium text-white/70 tracking-wide leading-none">

              Har Safar... Yaadgaar Banaye

            </p>

            <button className="mt-1 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-0.5 rounded text-[8px] font-bold flex items-center justify-center gap-0.5">

              <Download size={8} />

              Download Ticket

            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

/* FEATURE */
function Feature({ icon, title }) {

  return (
    <div className="text-center text-white/90 flex flex-col items-center justify-center">

      <div className="w-4 h-4 rounded-full border border-white/10 bg-white/5 flex items-center justify-center mx-auto text-cyan-300">

        {icon}

      </div>

      <p className="mt-0.5 text-[5px] font-bold uppercase">

        {title}

      </p>

    </div>
  );
}

/* INFO */
function Info({ icon, title, value }) {

  return (
    <div className="flex items-center gap-1 border-r border-gray-100 last:border-r-0 px-0.5 overflow-hidden">

      <div className="text-[#0a3386]">

        {icon}

      </div>

      <div className="min-w-0">

        <p className="text-gray-400 text-[5.5px] font-bold uppercase leading-none">

          {title}

        </p>

        <h3 className="text-[8px] font-black text-[#04194b] mt-0.5 leading-none truncate">

          {value}

        </h3>

      </div>

    </div>
  );
}