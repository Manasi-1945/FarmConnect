import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaTruck, FaBell, FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const SAMPLE_JOBS = [
  {
    _id: "job-1",
    dealId: "50e636dd-ff5d-4fc4-8e22-480f0f26bbf1",
    pickupLocation: "Panchganga Organic Farms Warehouse, Kolhapur",
    deliveryLocation: "Ruikar Colony, Near Market Yard, Kolhapur",
    freightCharge: 2400,
    status: "assigned",
    vehicleNumber: "MH-09-FC-4521",
    notes: "Keep produce shaded and ventilated during transit."
  },
  {
    _id: "job-2",
    dealId: "7c35a319-a9ac-4870-9607-b5d8cd65ffb3",
    pickupLocation: "Panchganga Organic Farms Warehouse, Kolhapur",
    deliveryLocation: "Ruikar Colony, Near Market Yard, Kolhapur",
    freightCharge: 2800,
    status: "in_transit",
    vehicleNumber: "MH-09-FC-4521",
    notes: "Dispatched on schedule."
  }
];

function TransporterDashboard() {
  const { isAuthenticated, user } = useAuth();
  const [availableJobs, setAvailableJobs] = useState([]);
  const [myDeliveries, setMyDeliveries] = useState(SAMPLE_JOBS);

  useEffect(() => {
    if (!isAuthenticated) return;
    api
      .get("/transport/available")
      .then((res) => {
        if (res.data?.success) setAvailableJobs(res.data.jobs || []);
      })
      .catch(() => {});

    if (user?.role === "transporter" || user?.role === "admin") {
      api
        .get("/transport/my-deliveries")
        .then((res) => {
          if (res.data?.success && res.data.jobs?.length > 0) {
            setMyDeliveries(res.data.jobs);
          }
        })
        .catch(() => {});
    }
  }, [isAuthenticated, user]);

  const handleAccept = async (jobId) => {
    try {
      const res = await api.put(`/transport/${jobId}/accept`, {});
      setAvailableJobs((prev) => prev.filter((j) => j._id !== jobId));
      setMyDeliveries((prev) => [res.data.job, ...prev]);
      toast.success("Delivery job accepted!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not accept job");
    }
  };

  const handleStatusUpdate = async (jobId, status) => {
    try {
      await api.put(`/transport/${jobId}/status`, { status });
      setMyDeliveries((prev) =>
        prev.map((j) => (j._id === jobId ? { ...j, status } : j))
      );
      toast.success(`Status updated to ${status.replace("_", " ")}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 min-h-[calc(100vh-260px)]">
      {/* Header banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="/images/transporter-truck.svg"
            alt="Agri Transport"
            className="w-24 h-20 object-contain"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Transport &amp; Logistics Network
            </h1>
            <p className="text-sm text-gray-600">
              Receive order notifications, accept farm pickups, and update live delivery status.
            </p>
          </div>
        </div>
        {!isAuthenticated && (
          <Link
            to="/login?role=transporter"
            className="bg-black text-white text-xs font-semibold px-5 py-2.5 rounded-md hover:bg-gray-800 shrink-0"
          >
            Login as Transporter
          </Link>
        )}
      </div>

      {/* Available Orders Pool */}
      <section className="mb-10">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
          <FaBell className="text-green-600" />
          New Order Notifications ({availableJobs.length})
        </h2>

        {availableJobs.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg p-6 text-sm text-gray-500">
            All current orders have been assigned. New buyer orders will appear here automatically.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {availableJobs.map((job) => (
              <div
                key={job._id}
                className="bg-white border border-gray-200 rounded-lg p-5 space-y-2 text-xs"
              >
                <p className="font-bold text-green-700">Deal #{job.dealId}</p>
                <p className="flex items-center gap-1.5 text-gray-700">
                  <FaMapMarkerAlt className="text-green-600" />
                  <strong>Pickup:</strong> {job.pickupLocation}
                </p>
                <p className="flex items-center gap-1.5 text-gray-700">
                  <FaTruck className="text-blue-600" />
                  <strong>Delivery:</strong> {job.deliveryLocation}
                </p>
                <p className="font-semibold text-gray-900">
                  Freight Charge: ₹{job.freightCharge}
                </p>
                {user?.role === "transporter" && (
                  <button
                    type="button"
                    onClick={() => handleAccept(job._id)}
                    className="mt-2 bg-green-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-700 cursor-pointer"
                  >
                    Accept Delivery
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Active & Completed Deliveries */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
          <FaTruck className="text-green-600" />
          Assigned Deliveries
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {myDeliveries.map((job) => (
            <div
              key={job._id}
              className="bg-white border border-gray-200 rounded-lg p-5 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-1.5 text-xs text-gray-700">
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-gray-100">
                  <h3 className="font-bold text-green-700 break-all">
                    Deal #{job.dealId}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 font-semibold capitalize shrink-0">
                    {job.status?.replace("_", " ")}
                  </span>
                </div>
                <p>
                  <strong>Pickup:</strong> {job.pickupLocation}
                </p>
                <p>
                  <strong>Delivery:</strong> {job.deliveryLocation}
                </p>
                {job.vehicleNumber && (
                  <p>
                    <strong>Vehicle:</strong> {job.vehicleNumber}
                  </p>
                )}
                <p>
                  <strong>Freight:</strong> ₹{job.freightCharge}
                </p>
                {job.notes && <p className="text-gray-500 italic">{job.notes}</p>}
              </div>

              {user?.role === "transporter" && job.status !== "delivered" && (
                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(job._id, "picked_up")}
                    className="bg-black text-white text-xs px-3 py-1.5 rounded hover:bg-gray-800 cursor-pointer"
                  >
                    Mark Picked Up
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(job._id, "in_transit")}
                    className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded hover:bg-blue-700 cursor-pointer"
                  >
                    In Transit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(job._id, "delivered")}
                    className="inline-flex items-center gap-1 bg-green-600 text-white text-xs px-3 py-1.5 rounded hover:bg-green-700 cursor-pointer"
                  >
                    <FaCheckCircle /> Delivered
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TransporterDashboard;
