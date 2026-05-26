import {
  Bus,
  Car,
  Plane,
  Building2,
  MapPinned,
  Users,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import busImg from "../assets/bus.png";
import carImg from "../assets/wedding cars.png";
import travellerImg from "../assets/traveller.png";
import tourImg from "../assets/kashmir.png";
import airportImg from "../assets/manali.png";
import corporateImg from "../assets/shirdi.png";

const services = [
  {
    title: "Luxury Bus",
    desc: "Premium AC luxury buses for comfortable journeys.",
    image: busImg,
    icon: <Bus size={20} />,
  },

  {
    title: "Wedding Cars",
    desc: "Luxury wedding cars with chauffeur service.",
    image: carImg,
    icon: <Car size={20} />,
  },

  {
    title: "Tempo Traveller",
    desc: "Best group travel experience with seating.",
    image: travellerImg,
    icon: <Users size={20} />,
  },

  {
    title: "Tour Packages",
    desc: "Affordable and customized India tour packages.",
    image: tourImg,
    icon: <MapPinned size={20} />,
  },

  {
    title: "Airport Pickup",
    desc: "On-time airport pickup and drop service.",
    image: airportImg,
    icon: <Plane size={20} />,
  },

  {
    title: "Corporate Travel",
    desc: "Professional corporate travel solutions.",
    image: corporateImg,
    icon: <Building2 size={20} />,
  },

  {
    title: "VIP Tours",
    desc: "Luxury VIP travel and personalized packages.",
    image: corporateImg,
    icon: <Building2 size={20} />,
  },

  {
    title: "Holiday Trips",
    desc: "Family holiday and vacation tour packages.",
    image: tourImg,
    icon: <MapPinned size={20} />,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-20 bg-[#f4f8fc] overflow-hidden"
    >

      {/* BG GLOW */}
      <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-blue-500/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-400/10 blur-[140px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">

        {/* TOP BADGE */}
        <div className="flex justify-center">

          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/20 bg-white shadow-lg">

            <Sparkles size={14} className="text-cyan-500" />

            <span className="text-cyan-600 uppercase tracking-[4px] font-semibold text-[11px]">
              Premium Travel Services
            </span>

          </div>

        </div>

        {/* HEADING */}
        <h2 className="text-[38px] md:text-[56px] font-black text-center text-[#07152f] mt-6 leading-tight">

          Our Luxury{" "}

          <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">
            Services
          </span>

        </h2>

        {/* LINE */}
        <div className="flex justify-center mt-5 mb-14">

          <div className="w-28 h-[4px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"></div>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {services.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[30px] bg-white border border-white/60 shadow-[0_10px_35px_rgba(0,0,0,0.06)] hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(37,99,235,0.18)] duration-700"
            >

              {/* LIGHT EFFECT */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 duration-700">

                <div className="absolute -top-16 -left-16 w-40 h-40 bg-blue-500/20 blur-3xl rounded-full"></div>

                <div className="absolute bottom-0 right-0 w-36 h-36 bg-cyan-400/20 blur-3xl rounded-full"></div>

              </div>

              {/* SHINE */}
              <div className="absolute inset-0 overflow-hidden">

                <div className="absolute top-0 -left-[120%] w-[70%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:left-[140%] duration-1000"></div>

              </div>

              {/* IMAGE */}
              <div className="relative overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-48 w-full object-cover group-hover:scale-110 duration-700"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

              </div>

              {/* CONTENT */}
              <div className="relative z-10 p-5">

                {/* ICON */}
                <div className="flex items-center justify-between mb-5">

                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-6 duration-500">

                    {item.icon}

                  </div>

                  <ArrowUpRight
                    size={22}
                    className="text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 duration-500"
                  />

                </div>

                {/* TITLE */}
                <h3 className="text-[20px] font-black text-[#07152f] mb-3 group-hover:text-blue-600 duration-300">

                  {item.title}

                </h3>

                {/* DESC */}
                <p className="text-gray-600 text-[14px] leading-7">

                  {item.desc}

                </p>

                {/* BOTTOM LINE */}
                <div className="mt-5 w-0 group-hover:w-full h-[3px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 duration-700"></div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}