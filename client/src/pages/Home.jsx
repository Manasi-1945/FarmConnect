import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar, FaLeaf, FaHandshake, FaTruck } from "react-icons/fa";
import api from "../utils/api";
import { SAMPLE_FARMERS } from "../utils/sampleData";

function Home() {
  const [farmers, setFarmers] = useState(SAMPLE_FARMERS);

  useEffect(() => {
    api
      .get("/auth/farmers")
      .then((res) => {
        if (res.data?.success && res.data.farmers?.length > 0) {
          setFarmers(res.data.farmers.slice(0, 4));
        }
      })
      .catch(() => {
        // Keep local sample farmers when offline
      });
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section matching report Page 14 screenshot */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 pt-4 pb-10 relative">
          <div className="relative w-full min-h-[260px] sm:min-h-[360px] flex items-center justify-center">
            <img
              src="/images/hero-plow.svg"
              alt="Farmer plowing field"
              className="w-full h-full object-contain max-h-[380px] opacity-90 select-none pointer-events-none"
            />

            {/* Centered FarmConnect overlay text & CTA buttons */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <div className="bg-white/75 backdrop-blur-[1px] px-6 py-4 rounded-xl">
                <h1 className="text-4xl sm:text-5xl font-bold text-green-700 tracking-tight">
                  FarmConnect
                </h1>
                <p className="mt-2 text-sm sm:text-base font-medium text-green-700">
                  Empowering farmers, nourishing homes
                </p>

                <div className="mt-5 flex items-center justify-center gap-3">
                  <Link
                    to="/login"
                    className="bg-black text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-md hover:bg-gray-800 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-black text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-md hover:bg-gray-800 transition"
                  >
                    Register
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connect Direct Farmers section matching report Page 14 screenshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-900 mb-8">
          Connect Direct Farmers from Various Regions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {farmers.map((farmer) => {
            const id = farmer.id || farmer._id;
            return (
              <Link
                key={id}
                to={`/farmers?region=${encodeURIComponent(farmer.region || "")}`}
                className="group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-xs hover:shadow-md transition"
              >
                <div className="h-44 bg-gray-100 overflow-hidden">
                  <img
                    src={farmer.profileImage || "/images/farmer-1.svg"}
                    alt={farmer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">
                      {farmer.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-medium">
                      <FaStar className="text-[11px]" />
                      {Number(farmer.rating || 4.7).toFixed(1)}
                    </span>
                  </div>
                  <p className="text-xs text-green-700 font-medium mt-0.5 truncate">
                    {farmer.farmName || "Regional Grower"}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    <FaMapMarkerAlt className="text-[11px]" />
                    {[farmer.city, farmer.state].filter(Boolean).join(", ")}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/crops"
            className="inline-block bg-black text-white text-sm font-medium px-6 py-2.5 rounded-md hover:bg-gray-800 transition"
          >
            Browse Fresh Crops
          </Link>
        </div>
      </section>

      {/* Ecosystem Overview Strip */}
      <section className="bg-green-50/60 border-t border-gray-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-4">
                <FaLeaf className="text-xl" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Direct Market Access</h3>
              <p className="text-sm text-gray-600">
                Farmers list crops with real-time prices, stock quantities, and organic labels directly for buyers.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-4">
                <FaHandshake className="text-xl" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Fair & Transparent Deals</h3>
              <p className="text-sm text-gray-600">
                Compare the same produce across multiple farmers and place orders securely via COD or UPI.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-4">
                <FaTruck className="text-xl" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Coordinated Logistics</h3>
              <p className="text-sm text-gray-600">
                Registered transporters receive order notifications and update live delivery tracking statuses.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
