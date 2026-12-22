import { useEffect, useState } from "react";
import { FaUsers, FaLeaf, FaShoppingBag, FaExclamationTriangle } from "react-icons/fa";
import api from "../../utils/api";

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    issues: 0
  });

  useEffect(() => {
    Promise.allSettled([
      api.get("/auth/users"),
      api.get("/products"),
      api.get("/orders/admin/all"),
      api.get("/issues")
    ]).then(([u, p, o, i]) => {
      setStats({
        users: u.status === "fulfilled" ? u.value.data?.count || 0 : 0,
        products: p.status === "fulfilled" ? p.value.data?.count || 0 : 0,
        orders: o.status === "fulfilled" ? o.value.data?.count || 0 : 0,
        issues: i.status === "fulfilled" ? i.value.data?.count || 0 : 0
      });
    });
  }, []);

  const cards = [
    { label: "Total Users", value: stats.users, icon: FaUsers },
    { label: "Listed Crops", value: stats.products, icon: FaLeaf },
    { label: "Total Orders", value: stats.orders, icon: FaShoppingBag },
    { label: "Open Issues", value: stats.issues, icon: FaExclamationTriangle }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 min-h-[calc(100vh-260px)]">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Overview</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs"
            >
              <Icon className="text-green-600 text-2xl mb-3" />
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              <p className="text-xs text-gray-500 mt-1">{card.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminDashboard;
