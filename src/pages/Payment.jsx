import { useLocation, useNavigate } from "react-router-dom";

export default function Payment() {

  const navigate = useNavigate();

  const location = useLocation();

  const seats = location.state?.seats || [];

  const bus = location.state?.bus;

  return (

    <div className="min-h-screen bg-[#03101d] flex items-center justify-center">

      <div className="bg-white/10 p-10 rounded-3xl border border-white/10 text-center">

        <h1 className="text-white text-4xl font-black mb-5">

          Payment

        </h1>

        <p className="text-cyan-300 text-xl mb-2">

          {bus?.from} → {bus?.to}

        </p>

        <p className="text-white mb-2">

          Seats : {seats.join(", ")}

        </p>

        <p className="text-white text-3xl font-black mb-8">

          ₹ {seats.length * bus?.price}

        </p>

        <button
          onClick={() =>
            navigate("/ticket", {
              state: {
                seats,
                bus,
              },
            })
          }
          className="bg-gradient-to-r from-cyan-400 to-blue-500 px-10 py-4 rounded-2xl text-white font-black text-xl"
        >
          Pay Now
        </button>

      </div>

    </div>
  );
}