import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBoxOpen, FaTruck, FaCheckCircle } from "react-icons/fa";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { SAMPLE_DEALS } from "../../utils/sampleData";

function BuyerDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState(SAMPLE_DEALS);

  useEffect(() => {
    api
      .get("/orders/my-orders")
      .then((res) => {
        if (res.data?.success && res.data.orders?.length > 0) {
          setOrders(res.data.orders);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 min-h-[calc(100vh-260px)]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
          <p className="text-sm text-gray-600">
            Track deliveries from farmers directly to {user?.city || "your address"}.
          </p>
        </div>
        <Link
          to="/crops"
          className="bg-black text-white text-xs font-medium px-4 py-2 rounded-md hover:bg-gray-800"
        >
          Browse More Crops
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
          <FaBoxOpen className="text-4xl text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600">You have not placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id || order.dealId}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-100">
                <div>
                  <h2 className="text-sm font-bold text-green-700 break-all">
                    Order #{order.dealId}
                  </h2>
                  <p className="text-xs text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    })}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-green-100 text-green-800 capitalize">
                  {order.status === "delivered" ? <FaCheckCircle /> : <FaTruck />}
                  {order.status?.replace("_", " ")}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-gray-700 mb-3">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                    <p className="font-bold text-gray-900">{item.name}</p>
                    <p>
                      ₹{item.price} × {item.quantity} = <strong>₹{item.total}</strong>
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap justify-between gap-2 text-xs text-gray-600 pt-2 border-t border-gray-100">
                <p>
                  <strong>Payment:</strong> {order.paymentMethod} ({order.paymentStatus})
                </p>
                <p>
                  <strong>Pickup:</strong> {order.pickupPoint || "Warehouse"}
                </p>
                <p className="font-bold text-gray-900">Total: ₹{order.totalAmount}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BuyerDashboard;
