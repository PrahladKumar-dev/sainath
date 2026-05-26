import {
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#020817] text-white py-8 overflow-hidden"
    >

      {/* BG EFFECT */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,174,255,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(0,255,255,0.06),transparent_30%)]"></div>

      {/* GLOW */}
      <div className="absolute top-0 left-0 w-[160px] h-[160px] bg-blue-500/20 blur-[90px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[160px] h-[160px] bg-cyan-400/20 blur-[90px] rounded-full"></div>

      {/* MAIN GRID */}
      <div className="relative z-10 max-w-[980px] mx-auto px-4 grid md:grid-cols-2 gap-5 items-start">

        {/* LEFT */}
        <div>

          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-400/20 bg-white/5 backdrop-blur-xl mb-4">

            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse"></span>

            <p className="text-cyan-300 uppercase tracking-[2px] font-semibold text-[9px]">
              Get In Touch
            </p>

          </div>

          {/* HEADING */}
          <h2 className="text-[28px] md:text-[40px] font-black leading-[1.1] mb-3">

            Contact{" "}

            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Sri Sai Nath
            </span>

          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-400 text-[13px] leading-[24px] max-w-[420px] mb-5">

            Experience premium buses, luxury cars and unforgettable travel
            journeys across India.

          </p>

          {/* CONTACT BOXES */}
          <div className="space-y-3">

            <ContactCard
              icon={<Phone size={16} />}
              title="Phone Number"
              value="+91 9717262426"
            />

            <ContactCard
              icon={<Mail size={16} />}
              title="Email Address"
              value="srisainathtourandtravel@gmail.com"
            />

            <ContactCard
              icon={<MapPin size={16} />}
              title="Service Area"
              value="Delhi • Bihar • All India"
            />

          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="relative">

          {/* FORM */}
          <div className="relative overflow-hidden bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[24px] p-4 shadow-[0_10px_30px_rgba(0,0,0,0.30)]">

            {/* LIGHT */}
            <div className="absolute top-0 left-[-90px] w-[120px] h-full bg-white/5 blur-3xl rotate-12"></div>

            {/* TITLE */}
            <h3 className="relative z-10 text-[22px] font-black mb-4">

              Send Inquiry

            </h3>

            {/* INPUTS */}
            <div className="relative z-10 space-y-3">

              <Input placeholder="Your Name" />

              <Input placeholder="Phone Number" />

              <textarea
                rows="3"
                placeholder="Trip Details"
                className="w-full px-4 py-3 rounded-xl bg-[#08111f]/80 border border-white/10 focus:border-cyan-400 outline-none text-white placeholder:text-gray-500 duration-300 resize-none text-sm"
              ></textarea>

            </div>

            {/* BUTTON */}
            <button className="relative z-10 w-full mt-4 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 hover:scale-[1.02] duration-500 text-white py-3 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(0,174,255,0.25)]">

              <Send size={15} />

              Send Inquiry

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

/* CONTACT CARD */
function ContactCard({ icon, title, value }) {
  return (
    <div className="group flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/30 rounded-[16px] px-3 py-3 transition-all duration-500 backdrop-blur-xl">

      {/* ICON */}
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 border border-cyan-400/20 flex items-center justify-center text-cyan-300 group-hover:scale-110 duration-500">

        {icon}

      </div>

      {/* TEXT */}
      <div>

        <p className="text-gray-400 text-[10px] uppercase tracking-[2px] mb-0.5">
          {title}
        </p>

        <h3 className="text-[13px] md:text-[15px] font-semibold text-white break-all">
          {value}
        </h3>

      </div>

    </div>
  );
}

/* INPUT */
function Input({ placeholder }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-xl bg-[#08111f]/80 border border-white/10 focus:border-cyan-400 outline-none text-white placeholder:text-gray-500 duration-300 text-sm"
    />
  );
}