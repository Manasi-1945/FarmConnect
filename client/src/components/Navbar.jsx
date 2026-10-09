import { Link } from "react-router-dom";
import { FaLeaf, FaShoppingCart, FaUser } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold"
        >
          <FaLeaf />
          FarmConnect
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="hover:text-green-200 transition"
          >
            Home
          </Link>

          <Link
            to="/crops"
            className="hover:text-green-200 transition"
          >
            Crops
          </Link>

          <Link
            to="/about"
            className="hover:text-green-200 transition"
          >
            About
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 hover:text-green-200 transition"
          >
            <FaUser />
            Login
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-2 hover:text-green-200 transition"
          >
            <FaShoppingCart />
            Cart
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;