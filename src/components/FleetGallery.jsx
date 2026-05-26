import {
  Bus,
  Car,
  Users,
  Snowflake,
  ShieldCheck,
  Music,
  Briefcase,
  Sofa,
  Sparkles,
} from "lucide-react";

import busImg from "../assets/bus.png";
import carImg from "../assets/car.png";
import travellerImg from "../assets/traveller.png";

const fleet = [
  {
    image: busImg,
    title: "Luxury Bus",
    features: [
      {
        icon: <Snowflake size={16} />,
        text: "AC Luxury Coach",
      },
      {
        icon: <Sofa size={16} />,
        text: "Spacious Seats",
      },
      {
        icon: <Bus size={16} />,
        text: "Pushback Seats",
      },
      {
        icon: <Music size={16} />,
        text: "Entertainment",
      },
    ],
  },

  {
    image: carImg,
    title: "Premium Car",
    features: [
      {
        icon: <Car size={16} />,
        text: "AC Sedan / SUV",
      },
      {
        icon: <ShieldCheck size={16} />,
        text: "Clean Interior",
      },
      {
        icon: <Users size={16} />,
        text: "Experienced Driver",
      },
      {
        icon: <ShieldCheck size={16} />,
        text: "Safe Journey",
      },
    ],
  },

  {
    image: travellerImg,
    title: "Traveller",
    features: [
      {
        icon: <Bus size={16} />,
        text: "AC Traveller",
      },
      {
        icon: <Users size={16} />,
        text: "Group Travel",
      },
      {
        icon: <Briefcase size={16} />,
        text: "Luggage Space",
      },
      {
        icon: <ShieldCheck size={16} />,
        text: "Comfort Ride",
      },
    ],
  },
];

export default function FleetGallery() {
  return (
    <section className="relative bg-[#f5f5f5] py-14 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-400/10 blur-[140px] rounded-full"></div>

      {/* HEADING */}
      <div className="text-center relative z-10">

        <p className="uppercase tracking-[5px] text-blue-500 font-semibold text-sm mb-3">
          Premium Collection
        </p>

        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a]">
          Our Luxury Fleet
        </h2>

        <div className="flex justify-center mt-4 mb-10">
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
        </div>

      </div>

      {/* CARDS */}
      <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-6 relative z-10">

        {fleet.map((item, index) => (
          <div
            key={index}
            className="group relative rounded-[28px] overflow-hidden bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg hover:-translate-y-3 hover:shadow-[0_25px_70px_rgba(37,99,235,0.25)] duration-700"
          >

            {/* ANIMATED BORDER LIGHT */}
            <div className="absolute inset-0 rounded-[28px] p-[1px] opacity-0 group-hover:opacity-100 duration-700">

              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 animate-spin"></div>

            </div>

            {/* SHINE EFFECT */}
            <div className="absolute inset-0 overflow-hidden z-10">

              <div className="absolute top-0 -left-[120%] w-[60%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:left-[150%] duration-1000"></div>

            </div>

            {/* IMAGE */}
            <div className="relative overflow-hidden">

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover group-hover:scale-110 duration-700"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

              {/* FLOATING BADGE */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold">

                <Sparkles size={14} />

                Premium

              </div>

            </div>

            {/* CONTENT */}
            <div className="relative z-20 p-5">

              {/* TITLE */}
              <h3 className="text-2xl font-bold text-center text-[#0f172a] mb-2 group-hover:text-blue-600 duration-500">
                {item.title}
              </h3>

              {/* LINE */}
              <div className="flex justify-center mb-5">
                <div className="w-16 h-[3px] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full group-hover:w-24 duration-500"></div>
              </div>

              {/* FEATURES */}
              <div className="grid grid-cols-2 gap-3">

                {item.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 bg-blue-50 rounded-xl px-3 py-2 group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-cyan-400 group-hover:text-white duration-500"
                  >

                    <div className="text-blue-500 group-hover:text-white duration-500">
                      {feature.icon}
                    </div>

                    <p className="text-xs font-semibold">
                      {feature.text}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}