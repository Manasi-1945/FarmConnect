import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaEdit, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { toast } from "react-toastify";
import api from "../../utils/api";
import { SAMPLE_DEALS, SAMPLE_PRODUCTS } from "../../utils/sampleData";
import DealCard from "../../components/DealCard";

const EMPTY_PRODUCT = {
  name: "",
  category: "Vegetables",
  labelType: "Organic",
  color: "Green",
  price: "",
  quantity: "",
  unit: "kg",
  location: "Kolhapur, Maharashtra",
  description: "",
  image: "/images/bhendi.svg"
};

function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState("deals");
  const [deals, setDeals] = useState(SAMPLE_DEALS);
  const [totalSales, setTotalSales] = useState(
    SAMPLE_DEALS.reduce((s, d) => s + d.totalAmount, 0)
  );
  const [myCrops, setMyCrops] = useState(SAMPLE_PRODUCTS.slice(0, 4));
  const [issues, setIssues] = useState([]);

  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [editingId, setEditingId] = useState(null);
  const [issueForm, setIssueForm] = useState({
    title: "",
    category: "logistics",
    priority: "medium",
    description: ""
  });

  useEffect(() => {
    api
      .get("/orders/farmer/deals")
      .then((res) => {
        if (res.data?.success && res.data.deals?.length > 0) {
          setDeals(res.data.deals);
          setTotalSales(res.data.totalSales);
        }
      })
      .catch(() => {});

    api
      .get("/products/farmer/my-products")
      .then((res) => {
        if (res.data?.success && res.data.products?.length > 0) {
          setMyCrops(res.data.products);
        }
      })
      .catch(() => {});

    api
      .get("/issues")
      .then((res) => {
        if (res.data?.success) setIssues(res.data.issues || []);
      })
      .catch(() => {});
  }, []);

  const handleConfirmOrder = async (orderId) => {
    try {
      await api.put(`/orders/${orderId}/confirm`);
      setDeals((prev) =>
        prev.map((d) => (d._id === orderId ? { ...d, status: "confirmed" } : d))
      );
      toast.success("Order confirmed");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to confirm order");
    }
  };

  const handleMarkPaid = async (orderId) => {
    try {
      await api.put(`/orders/${orderId}/payment`);
      setDeals((prev) =>
        prev.map((d) => (d._id === orderId ? { ...d, paymentStatus: "paid" } : d))
      );
      toast.success("Payment marked as received");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update payment");
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price || !productForm.quantity) {
      toast.error("Name, price, and quantity are required");
      return;
    }

    try {
      if (editingId) {
        const res = await api.put(`/products/${editingId}`, productForm);
        setMyCrops((prev) =>
          prev.map((p) => (p._id === editingId ? res.data.product : p))
        );
        toast.success("Crop updated successfully");
      } else {
        const res = await api.post("/products", productForm);
        setMyCrops((prev) => [res.data.product, ...prev]);
        toast.success("New crop added successfully");
      }
      setProductForm(EMPTY_PRODUCT);
      setEditingId(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save crop");
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      setMyCrops((prev) => prev.filter((p) => p._id !== id));
      toast.info("Crop deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete crop");
    }
  };

  const handleReportIssue = async (e) => {
    e.preventDefault();
    if (!issueForm.title || !issueForm.description) {
      toast.error("Please enter a title and description");
      return;
    }
    try {
      const res = await api.post("/issues", issueForm);
      setIssues((prev) => [res.data.issue, ...prev]);
      setIssueForm({ title: "", category: "logistics", priority: "medium", description: "" });
      toast.success("Problem reported successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit issue");
    }
  };

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)] py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Dashboard Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {activeTab === "deals"
              ? "Confirmed Deals"
              : activeTab === "crops"
              ? "Manage My Crops"
              : "Report Problem"}
          </h1>

          <div className="flex items-center gap-2 bg-white border border-gray-200 p-1 rounded-lg">
            {[
              { key: "deals", label: "Confirmed Deals" },
              { key: "crops", label: "My Crops" },
              { key: "issues", label: "Update Problem" }
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                  activeTab === tab.key
                    ? "bg-green-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* CONFIRMED DEALS TAB — exact layout from report Page 17 */}
        {activeTab === "deals" && (
          <div>
            {/* Green left-bordered Total Sales summary card */}
            <div className="bg-white border border-gray-200 border-l-4 border-l-green-600 rounded-md px-5 py-3.5 shadow-xs mb-6">
              <p className="text-green-700 font-bold text-lg">
                Total Sales: ₹{totalSales}
              </p>
            </div>

            {deals.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-lg p-12 text-center text-sm text-gray-500">
                No deals yet. Orders placed by buyers will appear here.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {deals.map((deal) => (
                  <DealCard
                    key={deal._id || deal.dealId}
                    deal={deal}
                    onConfirm={handleConfirmOrder}
                    onMarkPaid={handleMarkPaid}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* MY CROPS TAB — Add / Update / Delete Product */}
        {activeTab === "crops" && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleSaveProduct}
              className="bg-white border border-gray-200 rounded-xl p-5 space-y-3 h-fit"
            >
              <h2 className="font-bold text-gray-900 flex items-center gap-2 text-sm">
                <FaPlus className="text-green-600" />
                {editingId ? "Update Crop" : "Add New Crop"}
              </h2>

              <input
                type="text"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                placeholder="Crop name (e.g., Bhendi)"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-xs outline-none focus:border-green-600"
              />

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={productForm.category}
                  onChange={(e) =>
                    setProductForm({ ...productForm, category: e.target.value })
                  }
                  className="border border-gray-300 rounded-md px-2 py-2 text-xs bg-white"
                >
                  <option>Vegetables</option>
                  <option>Fruits</option>
                  <option>Nuts</option>
                  <option>Grains</option>
                </select>
                <select
                  value={productForm.labelType}
                  onChange={(e) =>
                    setProductForm({ ...productForm, labelType: e.target.value })
                  }
                  className="border border-gray-300 rounded-md px-2 py-2 text-xs bg-white"
                >
                  <option>Organic</option>
                  <option>Non-GMO</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  placeholder="Price (₹/kg)"
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs outline-none"
                />
                <input
                  type="number"
                  value={productForm.quantity}
                  onChange={(e) =>
                    setProductForm({ ...productForm, quantity: e.target.value })
                  }
                  placeholder="Quantity (kg)"
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={productForm.color}
                  onChange={(e) => setProductForm({ ...productForm, color: e.target.value })}
                  className="border border-gray-300 rounded-md px-2 py-2 text-xs bg-white"
                >
                  <option>Green</option>
                  <option>Red</option>
                  <option>Orange</option>
                  <option>Yellow</option>
                  <option>Brown</option>
                </select>
                <select
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="border border-gray-300 rounded-md px-2 py-2 text-xs bg-white"
                >
                  <option value="/images/bhendi.svg">Bhendi Illustration</option>
                  <option value="/images/bitter-gourd.svg">Bitter Gourd</option>
                  <option value="/images/broccoli.svg">Broccoli</option>
                  <option value="/images/tomato.svg">Tomato</option>
                  <option value="/images/spinach.svg">Spinach</option>
                  <option value="/images/coriander.svg">Coriander</option>
                  <option value="/images/mango.svg">Mango</option>
                  <option value="/images/onion.svg">Onion</option>
                  <option value="/images/potato.svg">Potato</option>
                  <option value="/images/apple.svg">Apple</option>
                  <option value="/images/almonds.svg">Almonds</option>
                </select>
              </div>

              <textarea
                rows="3"
                value={productForm.description}
                onChange={(e) =>
                  setProductForm({ ...productForm, description: e.target.value })
                }
                placeholder="Describe crop freshness, farming practice..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-xs outline-none"
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white text-xs font-semibold py-2.5 rounded-md hover:bg-green-700 cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Add Product"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setProductForm(EMPTY_PRODUCT);
                    }}
                    className="px-3 bg-gray-200 text-xs rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {myCrops.map((crop) => (
                <div
                  key={crop._id}
                  className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={crop.image || "/images/bhendi.svg"}
                        alt={crop.name}
                        className="w-16 h-16 bg-gray-50 rounded object-contain p-1"
                      />
                      <div>
                        <h3 className="font-bold text-gray-900 text-sm">{crop.name}</h3>
                        <p className="text-xs text-green-700 font-semibold">
                          ₹{crop.price} / {crop.unit || "kg"}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          Stock: {crop.quantity} {crop.unit || "kg"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(crop._id);
                        setProductForm({
                          name: crop.name,
                          category: crop.category,
                          labelType: crop.labelType || "Organic",
                          color: crop.color || "Green",
                          price: crop.price,
                          quantity: crop.quantity,
                          unit: crop.unit || "kg",
                          location: crop.location || "",
                          description: crop.description || "",
                          image: crop.image || "/images/bhendi.svg"
                        });
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1 bg-black text-white text-xs py-1.5 rounded hover:bg-gray-800 cursor-pointer"
                    >
                      <FaEdit /> Update
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(crop._id)}
                      className="flex-1 inline-flex items-center justify-center gap-1 bg-red-600 text-white text-xs py-1.5 rounded hover:bg-red-700 cursor-pointer"
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* UPDATE PROBLEM TAB */}
        {activeTab === "issues" && (
          <div className="grid md:grid-cols-2 gap-6">
            <form
              onSubmit={handleReportIssue}
              className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 h-fit"
            >
              <h2 className="font-bold text-gray-900 flex items-center gap-2 text-sm">
                <FaExclamationTriangle className="text-amber-500" />
                Submit a Problem Report
              </h2>
              <input
                type="text"
                value={issueForm.title}
                onChange={(e) => setIssueForm({ ...issueForm, title: e.target.value })}
                placeholder="Brief issue title"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-xs outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={issueForm.category}
                  onChange={(e) => setIssueForm({ ...issueForm, category: e.target.value })}
                  className="border border-gray-300 rounded-md px-2 py-2 text-xs bg-white"
                >
                  <option value="logistics">Logistics</option>
                  <option value="payment">Payment</option>
                  <option value="crop_quality">Crop Quality</option>
                  <option value="buyer_dispute">Buyer Dispute</option>
                  <option value="technical">Technical</option>
                </select>
                <select
                  value={issueForm.priority}
                  onChange={(e) => setIssueForm({ ...issueForm, priority: e.target.value })}
                  className="border border-gray-300 rounded-md px-2 py-2 text-xs bg-white"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>
              <textarea
                rows="4"
                value={issueForm.description}
                onChange={(e) =>
                  setIssueForm({ ...issueForm, description: e.target.value })
                }
                placeholder="Describe the issue clearly..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-xs outline-none"
              />
              <button
                type="submit"
                className="w-full bg-black text-white text-xs font-semibold py-2.5 rounded-md hover:bg-gray-800 cursor-pointer"
              >
                Submit Problem
              </button>
            </form>

            <div className="space-y-3">
              <h2 className="font-bold text-gray-900 text-sm">Reported Issues</h2>
              {issues.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-lg p-6 text-xs text-gray-500">
                  No reported issues yet.
                </div>
              ) : (
                issues.map((issue) => (
                  <div
                    key={issue._id}
                    className="bg-white border border-gray-200 rounded-lg p-4 text-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-gray-900">{issue.title}</h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 text-green-700 capitalize text-[11px]">
                        <FaCheckCircle className="text-[10px]" />
                        {issue.status?.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-gray-600">{issue.description}</p>
                    {issue.resolutionNote && (
                      <p className="mt-2 text-green-700 font-medium">
                        Note: {issue.resolutionNote}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FarmerDashboard;
