import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { login } = useAuth();

  const initialRole = searchParams.get("role") || "farmer";
  const [role, setRole] = useState(
    ["farmer", "buyer", "transporter"].includes(initialRole)
      ? initialRole
      : "farmer"
  );
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ identifier: "", password: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const paramRole = searchParams.get("role");
    if (paramRole && ["farmer", "buyer", "transporter"].includes(paramRole)) {
      setRole(paramRole);
    }
  }, [searchParams]);

  const switchRole = (newRole) => {
    setRole(newRole);
    setErrors({ identifier: "", password: "" });
    setSearchParams({ role: newRole });
  };

  const validate = () => {
    const next = { identifier: "", password: "" };
    const value = identifier.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const isPhone = /^\d{10}$/.test(value.replace(/\D/g, ""));

    if (!value || (!isEmail && !isPhone)) {
      next.identifier = "Invalid email or phone format";
    }
    if (!password || password.length < 6) {
      next.password = "Password must be at least 6 characters";
    }

    setErrors(next);
    return !next.identifier && !next.password;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const response = await api.post("/auth/login", {
        identifier: identifier.trim(),
        password,
        role
      });

      if (response.data?.success) {
        const { token, user } = response.data;
        login(user, token);
        toast.success(`Welcome back, ${user.name}!`);

        if (user.role === "farmer") navigate("/farmer/dashboard");
        else if (user.role === "buyer") navigate("/crops");
        else if (user.role === "transporter") navigate("/transporter/dashboard");
        else if (user.role === "admin") navigate("/admin/dashboard");
        else navigate("/");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed. Please check credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const isFarmer = role === "farmer";
  const isBuyer = role === "buyer";

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-100 flex flex-col items-center justify-center px-4 py-10">
      {/* Role switcher tabs */}
      <div className="flex items-center gap-2 mb-5 bg-white p-1 rounded-full border border-gray-200 shadow-xs">
        {[
          { key: "farmer", label: "Farmer" },
          { key: "buyer", label: "Wholesaler" },
          { key: "transporter", label: "Transporter" }
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => switchRole(tab.key)}
            className={`px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
              role === tab.key
                ? "bg-black text-white"
                : "text-gray-600 hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Centered Close button matching report Page 14 */}
      {isFarmer && (
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Close login"
          className="mb-3 w-8 h-8 rounded-full bg-gray-500 text-white flex items-center justify-center hover:bg-gray-700 transition cursor-pointer"
        >
          <FaTimes className="text-sm" />
        </button>
      )}

      {/* Login Card matching Page 14 (Farmer) & Page 15 (Wholesaler) */}
      <div className="w-full max-w-3xl bg-white rounded-xl border border-gray-200 shadow-md overflow-hidden grid md:grid-cols-2">
        {/* Left Visual */}
        <div
          className={`flex items-center justify-center p-6 ${
            isFarmer ? "bg-green-50" : isBuyer ? "bg-orange-50/40" : "bg-emerald-50"
          }`}
        >
          <img
            src={
              isFarmer
                ? "/images/farmer-field.svg"
                : isBuyer
                ? "/images/wholesaler-avatar.svg"
                : "/images/transporter-truck.svg"
            }
            alt={`${role} login`}
            className="w-full max-w-[290px] h-auto rounded-lg object-contain"
          />
        </div>

        {/* Right Form */}
        <div className="p-8 flex flex-col justify-center">
          <h1 className="text-xl font-bold text-gray-900 mb-5">
            {isFarmer
              ? "Login as Farmer"
              : isBuyer
              ? "Login as WholeSaler"
              : "Login as Transporter"}
          </h1>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <input
                type="text"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (errors.identifier) setErrors({ ...errors, identifier: "" });
                }}
                placeholder="Email or Phone Number"
                className={`w-full border rounded-md px-3.5 py-2.5 text-sm outline-none transition ${
                  errors.identifier
                    ? "border-red-400 focus:ring-2 focus:ring-red-200"
                    : "border-gray-300 focus:border-gray-600"
                }`}
              />
              {errors.identifier && (
                <p className="text-xs text-red-500 mt-1">{errors.identifier}</p>
              )}
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: "" });
                }}
                placeholder="Password"
                className={`w-full border rounded-md px-3.5 py-2.5 text-sm outline-none transition ${
                  errors.password
                    ? "border-red-400 focus:ring-2 focus:ring-red-200"
                    : "border-gray-300 focus:border-gray-600"
                }`}
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              )}
            </div>

            {isFarmer && (
              <div className="text-center">
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-red-500 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white text-sm font-semibold py-2.5 rounded-md transition cursor-pointer disabled:opacity-60 ${
                isFarmer
                  ? "bg-slate-800 hover:bg-black"
                  : isBuyer
                  ? "bg-red-400 hover:bg-red-500"
                  : "bg-green-700 hover:bg-green-800"
              }`}
            >
              {loading ? "Signing in..." : isFarmer ? "Log in" : "Login"}
            </button>
          </form>

          <p className="text-center text-xs text-gray-600 mt-5">
            Don&apos;t have an account?{" "}
            <Link
              to={`/register?role=${role}`}
              className="text-gray-900 font-semibold hover:underline"
            >
              {isFarmer ? "Signup" : "Sign up"}
            </Link>
          </p>

          {!isFarmer && (
            <p className="text-center mt-2">
              <Link
                to="/forgot-password"
                className="text-xs text-red-500 hover:underline"
              >
                Forgot password?
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
