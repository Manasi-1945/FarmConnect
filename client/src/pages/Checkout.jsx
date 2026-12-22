import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaMoneyBillWave, FaMobileAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import OrderStepper from "../components/OrderStepper";

function Checkout() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { items, totalPrice, removeFromCart, clearCart } = useCart();

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: user?.city || "",
    state: user?.state || "Maharashtra",
    pincode: user?.pincode || ""
  });
  const [pickupPoint, setPickupPoint] = useState("Warehouse");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [upiId, setUpiId] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");
  const [placing, setPlacing] = useState(false);

  const shippingFee = items.length > 0 ? 30 : 0;
  const finalTotal = Math.max(0, totalPrice + shippingFee - discount);

  const handleApplyPromo = async () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) return;

    try {
      const res = await api.post("/orders/promo/validate", {
        code,
        subtotal: totalPrice
      });
      if (res.data?.success) {
        setDiscount(res.data.discount);
        setAppliedPromo(res.data.code);
        toast.success(res.data.message);
      }
    } catch {
      // Fallback local check when offline
      if (code === "FARM10") {
        setDiscount(Math.round(totalPrice * 0.1));
        setAppliedPromo("FARM10");
        toast.success("Promo applied: 10% off your order");
      } else if (code === "FRESH50") {
        setDiscount(Math.min(50, totalPrice));
        setAppliedPromo("FRESH50");
        toast.success("Promo applied: ₹50 flat discount");
      } else {
        toast.error("Invalid promo code. Try FARM10 or FRESH50.");
      }
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (!shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.address) {
      toast.error("Please fill in your full name, phone number, and address");
      return;
    }
    if (paymentMethod === "UPI" && !upiId.trim()) {
      toast.error("Please enter your UPI ID");
      return;
    }

    if (!isAuthenticated) {
      toast.info("Please login as a buyer/wholesaler to place your order");
      navigate("/login?role=buyer");
      return;
    }

    try {
      setPlacing(true);
      const res = await api.post("/orders", {
        items: items.map((i) => ({
          product: i.product?._id || i.product,
          name: i.name,
          quantity: i.quantity
        })),
        shippingAddress,
        pickupPoint,
        paymentMethod,
        upiId,
        promoCode: appliedPromo,
        shippingFee
      });

      if (res.data?.success) {
        await clearCart();
        toast.success(`Order placed! Deal #${res.data.order?.dealId?.slice(0, 8)}`);
        navigate("/buyer/dashboard");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to place order. Please try again."
      );
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#eef7f1] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 3-step stepper matching Page 16 screenshot */}
        <OrderStepper activeStep={paymentMethod ? 3 : 2} />

        <form onSubmit={handlePlaceOrder} className="grid md:grid-cols-2 gap-6 items-start">
          {/* Left Column: Your Cart + Shipping Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-5 shadow-xs border border-gray-100">
              <h2 className="text-base font-bold text-gray-900 mb-4">Your Cart</h2>
              {items.length === 0 ? (
                <p className="text-xs text-gray-500">No items in cart.</p>
              ) : (
                <div className="divide-y divide-gray-100">
                  {items.map((item) => {
                    const id = item.product?._id || item.product;
                    return (
                      <div key={id} className="py-3 flex items-center gap-3">
                        <img
                          src={item.image || "/images/tomato.svg"}
                          alt={item.name}
                          className="w-14 h-14 rounded-md object-contain bg-gray-50 p-1 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-gray-900 truncate">
                            {item.name}
                          </h3>
                          <p className="text-[11px] text-gray-500 line-clamp-1">
                            {item.description || "Fresh farm produce"}
                          </p>
                          <p className="text-[11px] text-gray-600">
                            Quantity: {item.quantity}
                          </p>
                          <p className="text-xs font-bold text-green-700 mt-0.5">
                            ₹{item.price}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-red-500 hover:text-red-700 p-2 cursor-pointer"
                        >
                          <FaTrash className="text-xs" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl p-5 shadow-xs border border-gray-100 space-y-3">
              <h2 className="text-base font-bold text-gray-900">Shipping Details</h2>

              <div>
                <label className="block text-xs text-gray-600 mb-1">Full Name</label>
                <input
                  type="text"
                  value={shippingAddress.fullName}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, fullName: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-600 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={shippingAddress.phone}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, phone: e.target.value })
                  }
                  placeholder="Enter phone number"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-600 mb-1">Address</label>
                <input
                  type="text"
                  value={shippingAddress.address}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, address: e.target.value })
                  }
                  placeholder="Street, colony, landmark"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">City</label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, city: e.target.value })
                    }
                    placeholder="Kolhapur"
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Pincode</label>
                  <input
                    type="text"
                    value={shippingAddress.pincode}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, pincode: e.target.value })
                    }
                    placeholder="416005"
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-600 mb-1">Pickup Point</label>
                <select
                  value={pickupPoint}
                  onChange={(e) => setPickupPoint(e.target.value)}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600 bg-white"
                >
                  <option value="Warehouse">Warehouse</option>
                  <option value="Farm Gate">Farm Gate</option>
                  <option value="Local Mandi Yard">Local Mandi Yard</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Column: Payment + Order Summary */}
          <div className="bg-white rounded-xl p-5 shadow-xs border border-gray-100 space-y-6">
            <div>
              <h2 className="text-base font-bold text-gray-900 mb-4">Payment</h2>
              <div className="space-y-3">
                <label
                  className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer text-xs ${
                    paymentMethod === "Cash on Delivery"
                      ? "border-green-600 bg-green-50/40"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <FaMoneyBillWave className="text-green-600" />
                  <span className="font-medium text-gray-800">
                    Cash on Delivery
                  </span>
                </label>

                <label
                  className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer text-xs ${
                    paymentMethod === "UPI"
                      ? "border-green-600 bg-green-50/40"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={paymentMethod === "UPI"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <FaMobileAlt className="text-indigo-600" />
                  <span className="font-medium text-gray-800">
                    UPI / Google Pay
                  </span>
                </label>

                {paymentMethod === "UPI" && (
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="Enter UPI ID (e.g., name@okaxis)"
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
                  />
                )}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <h2 className="text-base font-bold text-gray-900 mb-3">
                Order Summary
              </h2>

              <div className="space-y-2 text-xs text-gray-600 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>₹{shippingFee}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-700 font-medium">
                    <span>Discount ({appliedPromo})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
              </div>

              {/* Promo code input + green Apply button */}
              <div className="flex gap-2 mb-5">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo code (e.g. FARM10)"
                  className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="bg-green-700 text-white text-xs font-medium px-4 py-2 rounded-md hover:bg-green-800 transition cursor-pointer"
                >
                  Apply
                </button>
              </div>

              <div className="flex justify-between text-sm font-bold text-gray-900 border-t border-gray-100 pt-3 mb-4">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>

              <button
                type="submit"
                disabled={placing}
                className="w-full bg-[#0d8a5a] hover:bg-[#0a7048] text-white text-sm font-semibold py-2.5 rounded-md transition cursor-pointer disabled:opacity-60"
              >
                {placing ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
