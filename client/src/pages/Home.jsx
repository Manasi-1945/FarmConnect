import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaShoppingBasket,
  FaTruck,
  FaUsers
} from "react-icons/fa";

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-green-50 min-h-[500px] flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-green-700 font-semibold text-lg mb-3">
              🌱 Welcome to FarmConnect
            </p>

            <h1 className="text-5xl font-bold text-gray-800 leading-tight">
              Connecting Farmers
              <span className="text-green-700"> Directly </span>
              With Buyers
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              Buy fresh agricultural products directly from farmers,
              discover quality crops, and simplify agricultural trade
              with FarmConnect.
            </p>

            <div className="flex gap-4 mt-8">

              <Link
                to="/crops"
                className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
              >
                Explore Crops
              </Link>

              <Link
                to="/register"
                className="border border-green-700 text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-100 transition"
              >
                Join FarmConnect
              </Link>

            </div>
          </div>

          {/* Hero Visual */}
          <div className="bg-green-700 rounded-3xl p-10 text-white text-center shadow-xl">

            <FaLeaf className="text-8xl mx-auto mb-6" />

            <h2 className="text-3xl font-bold">
              Fresh From Farm
            </h2>

            <p className="mt-3 text-green-100">
              Better connections. Better opportunities.
              Better agriculture.
            </p>

          </div>

        </div>
      </section>


      {/* Features Section */}
      <section className="py-16 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <h2 className="text-3xl font-bold text-gray-800">
              Why FarmConnect?
            </h2>

            <p className="text-gray-500 mt-3">
              A simple platform connecting the agricultural ecosystem.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-8">

            {/* Farmer */}
            <div className="p-8 rounded-2xl bg-green-50 text-center hover:shadow-lg transition">

              <FaLeaf className="text-5xl text-green-700 mx-auto mb-5" />

              <h3 className="text-xl font-bold text-gray-800">
                For Farmers
              </h3>

              <p className="text-gray-600 mt-3">
                List your crops and reach potential buyers
                directly.
              </p>

            </div>


            {/* Buyer */}
            <div className="p-8 rounded-2xl bg-green-50 text-center hover:shadow-lg transition">

              <FaShoppingBasket className="text-5xl text-green-700 mx-auto mb-5" />

              <h3 className="text-xl font-bold text-gray-800">
                For Buyers
              </h3>

              <p className="text-gray-600 mt-3">
                Discover fresh agricultural products and
                place orders easily.
              </p>

            </div>


            {/* Transporter */}
            <div className="p-8 rounded-2xl bg-green-50 text-center hover:shadow-lg transition">

              <FaTruck className="text-5xl text-green-700 mx-auto mb-5" />

              <h3 className="text-xl font-bold text-gray-800">
                For Transporters
              </h3>

              <p className="text-gray-600 mt-3">
                Connect with orders that require reliable
                transportation.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CTA Section */}
      <section className="bg-green-700 text-white py-16">

        <div className="max-w-4xl mx-auto text-center px-6">

          <FaUsers className="text-5xl mx-auto mb-5" />

          <h2 className="text-3xl font-bold">
            Be Part of the FarmConnect Community
          </h2>

          <p className="mt-4 text-green-100 text-lg">
            Whether you are a farmer, buyer, or transporter,
            FarmConnect helps you connect with the right people.
          </p>

          <Link
            to="/register"
            className="inline-block mt-8 bg-white text-green-700 px-7 py-3 rounded-lg font-bold hover:bg-green-50 transition"
          >
            Get Started
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;