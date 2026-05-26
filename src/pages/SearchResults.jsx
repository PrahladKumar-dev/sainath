import buses from "../data/buses";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

export default function SearchResults() {

  const navigate = useNavigate();

  const location = useLocation();

  const {
    from,
    to,
    date,
  } = location.state || {};

  return (

    <div className="min-h-screen bg-[#02101d] text-white px-5 py-10">

      <h1 className="text-6xl font-black text-center mb-14">

        Available

        <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
          {" "}Buses
        </span>

      </h1>

      <div className="max-w-6xl mx-auto grid gap-6">

        {buses.map((bus) => (

          <div
            key={bus.id}
            className="bg-white/5 border border-cyan-400/20 rounded-[30px] p-8"
          >

            <div className="flex justify-between items-center">

              {/* LEFT */}
              <div>

                <h2 className="text-5xl font-black">
                  {bus.name}
                </h2>

                <p className="text-cyan-300 text-2xl mt-2">
                  {from} → {to}
                </p>

                <p className="text-white/70 mt-2 text-xl">
                  {bus.type}
                </p>

                <p className="text-white/50 mt-2">
                  Departure : 08:30 PM
                </p>

              </div>

              {/* RIGHT */}
              <div className="text-right">

                <h3 className="text-6xl font-black text-cyan-300">
                  ₹ {bus.price}
                </h3>

                <p className="text-white/70 mt-3 text-xl">
                  Seats Left : {bus.seatsLeft}
                </p>

                <button

                  onClick={() =>
                    navigate("/seat-selection", {
                      state: {
                        bus,
                        from,
                        to,
                        date,
                      },
                    })
                  }

                  className="mt-6 bg-gradient-to-r from-cyan-400 to-blue-500 px-10 py-4 rounded-2xl font-black text-xl"
                >
                  Select Seats
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}