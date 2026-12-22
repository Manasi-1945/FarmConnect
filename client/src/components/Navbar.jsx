import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaSearch, FaUser, FaShoppingCart, FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { items } = useCart();

  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const isHome = location.pathname === "/";
  const isFarmerTheme = location.pathname.startsWith("/farmer");
  const showSearch = !isHome && !location.pathname.startsWith("/login") && !location.pathname.startsWith("/register");

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/crops?search=${encodeURIComponent(query)}` : "/crops");
  };

  const getDashboardPath = () => {
    if (!user) return "/login";
    if (user.role === "farmer") return "/farmer/dashboard";
    if (user.role === "transporter") return "/transporter/dashboard";
    if (user.role === "admin") return "/admin/dashboard";
    return "/buyer/dashboard";
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Home icon + FarmConnect wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 font-bold text-lg text-gray-900 hover:opacity-80 transition"
        >
          <FaHome
            className={`text-xl ${
              isFarmerTheme ? "text-green-600" : "text-gray-900"
            }`}
          />
          {!isFarmerTheme && <span>FarmConnect</span>}
        </Link>

        {/* Center: Search bar (shown on inner pages matching report screenshots 15-17) */}
        {showSearch && (
          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center flex-1 max-w-md border border-gray-300 rounded-full bg-gray-50 pl-4 pr-1 py-1 focus-within:border-gray-500 transition"
          >
            <FaSearch className="text-gray-400 text-sm mr-2 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search anything..."
              className="w-full bg-transparent text-sm text-gray-800 outline-none"
            />
            <button
              type="submit"
              className="bg-black text-white text-xs font-medium px-4 py-1.5 rounded-full hover:bg-gray-800 transition cursor-pointer"
            >
              Search
            </button>
          </form>
        )}

        {/* Right: Navigation links matching report screenshots */}
        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-gray-800">
          <Link
            to="/"
            className={`hover:text-green-700 transition ${
              location.pathname === "/" ? "font-semibold text-black" : ""
            }`}
          >
            Home
          </Link>
          <Link
            to="/farmers"
            className={`hidden sm:inline hover:text-green-700 transition ${
              location.pathname === "/farmers" ? "font-semibold text-black" : ""
            }`}
          >
            Farmers
          </Link>
          <Link
            to="/crops"
            className={`hover:text-green-700 transition ${
              location.pathname.startsWith("/crops") ? "font-semibold text-black" : ""
            }`}
          >
            Crops
          </Link>
          <Link
            to="/transport"
            className={`hidden sm:inline hover:text-green-700 transition ${
              location.pathname.startsWith("/transport") ? "font-semibold text-black" : ""
            }`}
          >
            Transport
          </Link>
          <Link
            to="/about"
            className={`hidden sm:inline hover:text-green-700 transition ${
              location.pathname === "/about" ? "font-semibold text-black" : ""
            }`}
          >
            About
          </Link>

          {/* Profile icon & dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="User account menu"
              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 text-gray-900 transition cursor-pointer"
            >
              <FaUser className="text-base" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-lg py-2 text-sm z-50">
                {isAuthenticated && user ? (
                  <>
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-semibold text-gray-900 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">
                        {user.role} account
                      </p>
                    </div>
                    <Link
                      to={getDashboardPath()}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      <FaTachometerAlt className="text-green-600" />
                      Dashboard
                    </Link>
                    <Link
                      to="/cart"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      <FaShoppingCart className="text-gray-600" />
                      Cart ({items.length})
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login?role=farmer"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Login as Farmer
                    </Link>
                    <Link
                      to="/login?role=buyer"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Login as Wholesaler
                    </Link>
                    <Link
                      to="/login?role=transporter"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Login as Transporter
                    </Link>
                    <div className="border-t border-gray-100 my-1" />
                    <Link
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-green-700 font-semibold hover:bg-green-50"
                    >
                      Create Account
                    </Link>
                    <Link
                      to="/cart"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      <FaShoppingCart className="text-gray-600" />
                      Cart ({items.length})
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
