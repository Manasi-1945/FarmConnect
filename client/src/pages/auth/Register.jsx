import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FaLeaf, FaUser, FaTruck } from "react-icons/fa";
import { toast } from "react-toastify";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  const initialRole = searchParams.get("role");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: ["farmer", "buyer", "transporter"].includes(initialRole)
      ? initialRole
      : "buyer",
    address: "",
    city: "",
    state: "Maharashtra",
    pincode: "",
    region: "Western Maharashtra",
    farmName: "",
    vehicleType: "",
    vehicleNumber: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      toast.error("Please fill all required fields");
      return;
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      const response = await api.post("/auth/register", formData);
      if (response.data?.success) {
        if (response.data.token) {
          login(response.data.user, response.data.token);
        }
        toast.success("Account created successfully!");
        const r = response.data.user?.role || formData.role;
        if (r === "farmer") navigate("/farmer/dashboard");
        else if (r === "transporter") navigate("/transporter/dashboard");
        else navigate("/crops");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-green-50/40 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-green-700">FarmConnect</h1>
          <p className="text-sm text-gray-600 mt-1">
            Create your account as a Farmer, Wholesaler (Buyer), or Transporter
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selector */}
            <div>
              <h2 className="text-sm font-bold text-gray-900 mb-3">
                Select Account Type
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { key: "farmer", label: "Farmer", desc: "List & sell crops", icon: FaLeaf },
                  { key: "buyer", label: "Buyer / Wholesaler", desc: "Browse & buy fresh", icon: FaUser },
                  { key: "transporter", label: "Transporter", desc: "Deliver farm orders", icon: FaTruck }
                ].map((item) => {
                  const Icon = item.icon;
                  const active = formData.role === item.key;
                  return (
                    <button
                      type="button"
                      key={item.key}
                      onClick={() => setFormData({ ...formData, role: item.key })}
                      className={`p-4 rounded-lg border text-left transition cursor-pointer ${
                        active
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <Icon
                        className={`text-xl mb-2 ${
                          active ? "text-green-700" : "text-gray-500"
                        }`}
                      />
                      <p className="text-sm font-semibold text-gray-900">
                        {item.label}
                      </p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Basic Details */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                />
              </div>
            </div>

            {/* Role-specific fields */}
            {formData.role === "farmer" && (
              <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Farm Name
                  </label>
                  <input
                    type="text"
                    name="farmName"
                    value={formData.farmName}
                    onChange={handleChange}
                    placeholder="e.g., Panchganga Organic Farms"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Region
                  </label>
                  <input
                    type="text"
                    name="region"
                    value={formData.region}
                    onChange={handleChange}
                    placeholder="e.g., Western Maharashtra"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                  />
                </div>
              </div>
            )}

            {formData.role === "transporter" && (
              <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Vehicle Type
                  </label>
                  <input
                    type="text"
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    placeholder="e.g., Refrigerated Mini Truck"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    placeholder="e.g., MH-09-FC-4521"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                  />
                </div>
              </div>
            )}

            {/* Address */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Street, Village, Landmark"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g., Kolhapur"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Maharashtra"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="416005"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-green-600"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white font-semibold py-3 rounded-md hover:bg-gray-800 transition cursor-pointer disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="text-center text-xs text-gray-600 mt-5">
            Already have an account?{" "}
            <Link to="/login" className="text-green-700 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
