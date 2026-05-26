import { useState } from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

export default function SeatSelection() {

  const location = useLocation();

  const navigate = useNavigate();

  const {
    bus,
    from,
    to,
    date,
  } = location.state;

  const [selectedSeats, setSelectedSeats] = useState([]);

  const seats = Array.from(
    { length: 32 },
    (_, i) => i + 1
  );

  const toggleSeat = (seat) => {

    if (selectedSeats.includes(seat)) {

      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      );

    } else {

      setSelectedSeats([
        ...selectedSeats,
        seat,
      ]);
    }
  };

  return (

    <div className="min-h-screen bg-[#02101d] text-white px-5 py-10 flex justify-center">

      <div className="w-full max-w-5xl">

        <div className="text-center mb-10">

          <h1 className="text-6xl font-black">

            Select Your

            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              {" "}Seats
            </span>

          </h1>

          <p className="text-white/60 text-2xl mt-4">
            {bus.name}
          </p>

          <p className="text-cyan-300 mt-2 text-xl">
            {from} → {to}
          </p>

        </div>

        {/* BUS */}
        <div className="bg-white/5 border border-cyan-400/20 rounded-[30px] p-8">

          <div className="bg-white/10 rounded-2xl py-5 text-center text-3xl font-black mb-10">
            DRIVER
          </div>

          {/* SEATS */}
          <div className="grid grid-cols-4 gap-5">

            {seats.map((seat) => {

              const selected =
                selectedSeats.includes(seat);

              return (

                <button
                  key={seat}
                  onClick={() => toggleSeat(seat)}
                  className={`h-[80px] rounded-2xl text-2xl font-black border duration-300

                  ${
                    selected
                      ? "bg-gradient-to-r from-cyan-400 to-blue-500 border-cyan-300 scale-105"
                      : "bg-white/5 border-white/10"
                  }
                  `}
                >
                  {seat}
                </button>

              );
            })}

          </div>

          {/* BOTTOM */}
          <div className="mt-10 flex justify-between items-center">

            <div>

              <p className="text-white/60">
                Selected Seats
              </p>

              <h2 className="text-4xl font-black text-cyan-300 mt-2">

                {
                  selectedSeats.length > 0
                    ? selectedSeats.join(", ")
                    : "None"
                }

              </h2>

            </div>

            <div>

              <p className="text-white/60">
                Total Amount
              </p>

              <h2 className="text-5xl font-black mt-2">

                ₹
                {
                  bus.price *
                  selectedSeats.length
                }

              </h2>

            </div>

            <button

              onClick={() =>
                navigate("/ticket", {
                  state: {
                    bus,
                    from,
                    to,
                    date,
                    seats: selectedSeats,
                  },
                })
              }

              className="bg-gradient-to-r from-cyan-400 to-blue-500 px-10 py-5 rounded-2xl font-black text-xl"
            >
              Confirm Booking
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}