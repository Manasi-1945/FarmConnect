import Transport from "../models/Transport.js";
import Order from "../models/Order.js";

// GET AVAILABLE DELIVERY JOBS (Transporters see incoming orders)
export const getAvailableJobs = async (_req, res) => {
  try {
    const jobs = await Transport.find({ status: "available" })
      .populate("farmer", "name phone city state farmName")
      .populate("buyer", "name phone city state")
      .populate("order", "dealId totalAmount paymentMethod items")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET TRANSPORTER'S ASSIGNED DELIVERIES & NOTIFICATIONS
export const getMyDeliveries = async (req, res) => {
  try {
    const jobs = await Transport.find({ transporter: req.user._id })
      .populate("farmer", "name phone city state farmName")
      .populate("buyer", "name phone city state")
      .populate("order", "dealId totalAmount paymentMethod items status")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      unreadCount: jobs.filter((j) => !j.notificationRead).length,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// ACCEPT / ASSIGN TRANSPORTER TO A DELIVERY
export const acceptDeliveryJob = async (req, res) => {
  try {
    const job = await Transport.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Delivery job not found"
      });
    }

    job.transporter = req.user._id;
    job.vehicleType = req.body.vehicleType || req.user.vehicleType || "Mini Truck";
    job.vehicleNumber = req.body.vehicleNumber || req.user.vehicleNumber || "";
    job.status = "assigned";
    job.notificationRead = true;
    await job.save();

    await Order.findByIdAndUpdate(job.order, {
      transporter: req.user._id,
      $push: {
        trackingHistory: {
          status: "confirmed",
          note: `Assigned to transporter ${req.user.name} (${job.vehicleNumber || job.vehicleType})`
        }
      }
    });

    res.status(200).json({
      success: true,
      message: "Delivery job accepted",
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// UPDATE DELIVERY STATUS (picked_up -> in_transit -> delivered)
export const updateDeliveryStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const allowed = ["assigned", "picked_up", "in_transit", "delivered", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery status"
      });
    }

    const job = await Transport.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Delivery job not found"
      });
    }

    job.status = status;
    if (notes !== undefined) job.notes = notes;
    job.notificationRead = true;
    await job.save();

    const mappedOrderStatus =
      status === "picked_up" || status === "in_transit"
        ? "in_transit"
        : status === "delivered"
        ? "delivered"
        : status === "cancelled"
        ? "cancelled"
        : "confirmed";

    await Order.findByIdAndUpdate(job.order, {
      status: mappedOrderStatus,
      $push: {
        trackingHistory: {
          status: mappedOrderStatus,
          note: notes || `Delivery updated to ${status.replace("_", " ")}`
        }
      }
    });

    res.status(200).json({
      success: true,
      message: "Delivery status updated",
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// MARK NOTIFICATION AS READ
export const markNotificationRead = async (req, res) => {
  try {
    const job = await Transport.findByIdAndUpdate(
      req.params.id,
      { notificationRead: true },
      { new: true }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Transport job not found"
      });
    }

    res.status(200).json({
      success: true,
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};
