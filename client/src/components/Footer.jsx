import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaPaperPlane } from "react-icons/fa";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed to FarmConnect seasonal crop updates!");
    setEmail("");
  };

  return (
    <footer className="bg-black text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Column 1: Subscribe */}
        <div>
          <h3 className="text-lg font-bold mb-3">FarmConnect</h3>
          <p className="text-sm text-gray-300 mb-3">Get fresh harvest alerts</p>
          <form
            onSubmit={handleSubscribe}
            className="flex items-center border border-gray-500 rounded px-3 py-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-transparent text-xs text-white placeholder-gray-400 outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="text-gray-300 hover:text-white ml-2 cursor-pointer"
            >
              <FaPaperPlane className="text-xs" />
            </button>
          </form>
        </div>

        {/* Column 2: Support */}
        <div>
          <h3 className="text-base font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-xs text-gray-300 leading-relaxed">
            <li>Gokul Shirgaon, Kolhapur, Maharashtra 416234</li>
            <li>support@farmconnect.in</li>
            <li>+91 231 263 8566</li>
          </ul>
        </div>

        {/* Column 3: Account */}
        <div>
          <h3 className="text-base font-semibold mb-3">Account</h3>
          <ul className="space-y-2 text-xs text-gray-300">
            <li>
              <Link to="/buyer/dashboard" className="hover:text-white transition">
                My Account
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-white transition">
                Login / Register
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white transition">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/farmer/dashboard" className="hover:text-white transition">
                Farmer Deals
              </Link>
            </li>
            <li>
              <Link to="/crops" className="hover:text-white transition">
                Shop Crops
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Quick Link */}
        <div>
          <h3 className="text-base font-semibold mb-3">Quick Link</h3>
          <ul className="space-y-2 text-xs text-gray-300">
            <li>
              <Link to="/about" className="hover:text-white transition">
                About FarmConnect
              </Link>
            </li>
            <li>
              <Link to="/farmers" className="hover:text-white transition">
                Regional Farmers
              </Link>
            </li>
            <li>
              <Link to="/transport" className="hover:text-white transition">
                Transport Network
              </Link>
            </li>
            <li>
              <Link to="/about#objectives" className="hover:text-white transition">
                Fair Pricing Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 5: Platform Info */}
        <div>
          <h3 className="text-base font-semibold mb-3">Direct Trade</h3>
          <p className="text-xs text-gray-400 mb-3">
            Zero middlemen. Transparent farm-to-buyer commerce.
          </p>
          <div className="inline-flex flex-col gap-1 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-300">
            <span className="font-semibold text-green-400">MERN Stack</span>
            <span>MongoDB · Express · React · Node</span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-5 text-center text-xs text-gray-500">
        © Copyright FarmConnect 2025. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
