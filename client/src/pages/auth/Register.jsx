import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaMapMarkerAlt,
  FaLeaf
} from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "buyer",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        formData
      );

      if (response.data.success) {
        toast.success("Registration successful!");

        setTimeout(() => {
          navigate("/login");
        }, 1000);
      }

    } catch (error) {
      console.error("Registration error:", error);

      toast.error(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-green-50 py-12 px-4">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-700 text-white rounded-full mb-4">
            <FaLeaf className="text-3xl" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Create Your Account
          </h1>

          <p className="text-gray-600 mt-2">
            Join the FarmConnect community
          </p>

        </div>


        {/* Registration Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <form onSubmit={handleSubmit}>

            {/* Basic Information */}
            <h2 className="text-xl font-bold text-green-700 mb-5">
              Basic Information
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              {/* Name */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>

                <div className="relative">

                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-500"
                  />

                </div>
              </div>


              {/* Email */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Email *
                </label>

                <div className="relative">

                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-500"
                  />

                </div>
              </div>


              {/* Phone */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Phone *
                </label>

                <div className="relative">

                  <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-500"
                  />

                </div>
              </div>


              {/* Password */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Password *
                </label>

                <div className="relative">

                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create password"
                    className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-500"
                  />

                </div>
              </div>

            </div>


            {/* Role */}
            <h2 className="text-xl font-bold text-green-700 mt-8 mb-5">
              Account Type
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <label
                className={`border rounded-xl p-4 cursor-pointer text-center transition ${
                  formData.role === "farmer"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="farmer"
                  checked={formData.role === "farmer"}
                  onChange={handleChange}
                  className="hidden"
                />

                <FaLeaf className="text-3xl text-green-700 mx-auto mb-2" />

                <span className="font-semibold">
                  Farmer
                </span>
              </label>


              <label
                className={`border rounded-xl p-4 cursor-pointer text-center transition ${
                  formData.role === "buyer"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="buyer"
                  checked={formData.role === "buyer"}
                  onChange={handleChange}
                  className="hidden"
                />

                <FaUser className="text-3xl text-green-700 mx-auto mb-2" />

                <span className="font-semibold">
                  Buyer
                </span>
              </label>


              <label
                className={`border rounded-xl p-4 cursor-pointer text-center transition ${
                  formData.role === "transporter"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="transporter"
                  checked={formData.role === "transporter"}
                  onChange={handleChange}
                  className="hidden"
                />

                <FaMapMarkerAlt className="text-3xl text-green-700 mx-auto mb-2" />

                <span className="font-semibold">
                  Transporter
                </span>
              </label>

            </div>


            {/* Address */}
            <h2 className="text-xl font-bold text-green-700 mt-8 mb-5">
              Address
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              {/* Address */}
              <div className="md:col-span-2">

                <label className="block font-semibold text-gray-700 mb-2">
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  className="w-full border border-gray-300 rounded-lg py-3 px-4 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>


              {/* City */}
              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  className="w-full border border-gray-300 rounded-lg py-3 px-4 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>


              {/* State */}
              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                  className="w-full border border-gray-300 rounded-lg py-3 px-4 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>


              {/* Pincode */}
              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Pincode
                </label>

                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="Enter pincode"
                  className="w-full border border-gray-300 rounded-lg py-3 px-4 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>

            </div>


            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-8 bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white font-bold py-3 rounded-lg transition"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>


          {/* Login */}
          <div className="text-center mt-6">

            <p className="text-gray-600">
              Already have an account?{" "}

              <Link
                to="/login"
                className="text-green-700 font-bold hover:underline"
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;