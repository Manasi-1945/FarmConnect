import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaMapMarkerAlt, FaPhoneAlt, FaStar, FaLeaf } from "react-icons/fa";
import api from "../utils/api";
import { SAMPLE_FARMERS } from "../utils/sampleData";

function Farmers() {
  const [searchParams] = useSearchParams();
  const initialRegion = searchParams.get("region") || "All";
  const [region, setRegion] = useState(initialRegion);
  const [farmers, setFarmers] = useState(SAMPLE_FARMERS);

  useEffect(() => {
    api
      .get("/auth/farmers")
      .then((res) => {
        if (res.data?.success && res.data.farmers?.length > 0) {
          setFarmers(res.data.farmers);
        }
      })
      .catch(() => {
        // Keep local sample farmers
      });
  }, []);

  const regions = [
    "All",
    ...Array.from(new Set(farmers.map((f) => f.region).filter(Boolean)))
  ];

  const filtered =
    region === "All"
      ? farmers
      : farmers.filter((f) => f.region === region);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Connect Direct Farmers from Various Regions
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Verified regional growers selling fresh produce directly without intermediaries.
        </p>
      </div>

      {/* Region filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {regions.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
              region === r
                ? "bg-black text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((farmer) => {
          const id = farmer.id || farmer._id;
          return (
            <div
              key={id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-green-50 overflow-hidden">
                  <img
                    src={farmer.profileImage || "/images/farmer-1.svg"}
                    alt={farmer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-gray-900">{farmer.name}</h2>
                    <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-semibold">
                      <FaStar />
                      {Number(farmer.rating || 4.7).toFixed(1)}
                    </span>
                  </div>
                  <p className="text-xs text-green-700 font-semibold mt-0.5">
                    {farmer.farmName}
                  </p>
                  <p className="text-xs text-gray-600 mt-2 line-clamp-3">
                    {farmer.bio}
                  </p>
                  <div className="mt-3 space-y-1 text-xs text-gray-500">
                    <p className="flex items-center gap-1.5">
                      <FaMapMarkerAlt className="text-green-600" />
                      {[farmer.city, farmer.state].filter(Boolean).join(", ")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <FaPhoneAlt className="text-green-600 text-[10px]" />
                      {farmer.phone}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <FaLeaf className="text-green-600" />
                      {farmer.cropCount || 0} active listings
                    </p>
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4">
                <Link
                  to={`/crops?search=${encodeURIComponent(farmer.city || "")}`}
                  className="block w-full bg-black text-white text-xs font-medium text-center py-2 rounded-md hover:bg-gray-800 transition"
                >
                  View Crops
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Farmers;
