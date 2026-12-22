import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";
import Transport from "../models/Transport.js";

const PROMO_CODES = {
  FARM10: { percent: 10, label: "10% off your order" },
  FRESH50: { flat: 50, label: "₹50 flat discount" },
  DIRECT15: { percent: 15, label: "15% direct farm discount" }
};

export const validatePromoCode = async (req, res) => {
  const { code, subtotal = 0 } = req.body || {};
  const normalized = (code || "").trim().toUpperCase();
  const promo = PROMO_CODES[normalized];

  if (!promo) {
    return res.status(400).json({
      success: false,
      message: "Invalid promo code. Try FARM10 or FRESH50."
    });
  }

  const discount = promo.percent
    ? Math.round((Number(subtotal) * promo.percent) / 100)
    : Math.min(promo.flat, Number(subtotal));

  return res.status(200).json({
    success: true,
    code: normalized,
    discount,
    message: `Promo applied: ${promo.label}`
  });
};

// CREATE ORDER (Buyer / Wholesaler Checkout)
export const createOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      pickupPoint = "Warehouse",
      paymentMethod = "Cash on Delivery",
      upiId = "",
      promoCode = "",
      shippingFee = 30
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must contain at least one crop item"
      });
    }

    if (
      !shippingAddress?.fullName ||
      !shippingAddress?.phone ||
      !shippingAddress?.address
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete shipping details"
      });
    }

    const orderItems = [];
    let subtotal = 0;

    for (const reqItem of items) {
      const product = await Product.findById(reqItem.product);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${reqItem.name || reqItem.product}`
        });
      }

      const qty = Math.max(1, Number(reqItem.quantity));
      if (product.quantity < qty) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`
        });
      }

      const lineTotal = product.price * qty;
      subtotal += lineTotal;

      orderItems.push({
        product: product._id,
        farmer: product.farmer,
        name: product.name,
        price: product.price,
        quantity: qty,
        total: lineTotal,
        image: product.image
      });

      // Deduct inventory
      product.quantity -= qty;
      if (product.quantity === 0) {
        product.status = "sold_out";
      }
      await product.save();
    }

    let discount = 0;
    const normalizedPromo = (promoCode || "").trim().toUpperCase();
    if (PROMO_CODES[normalizedPromo]) {
      const promo = PROMO_CODES[normalizedPromo];
      discount = promo.percent
        ? Math.round((subtotal * promo.percent) / 100)
        : Math.min(promo.flat, subtotal);
    }

    const finalShipping = subtotal > 0 ? Number(shippingFee) : 0;
    const totalAmount = Math.max(0, subtotal + finalShipping - discount);

    const order = await Order.create({
      buyer: req.user._id,
      buyerName: shippingAddress.fullName || req.user.name,
      items: orderItems,
      subtotal,
      shippingFee: finalShipping,
      discount,
      promoCode: normalizedPromo,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === "UPI" && upiId ? "paid" : "pending",
      upiId,
      pickupPoint,
      shippingAddress,
      status: "pending",
      trackingHistory: [
        {
          status: "pending",
          note: `Order placed via ${paymentMethod}`
        }
      ]
    });

    // Create available transport job notification for logistics network
    const primaryFarmer = orderItems[0].farmer;
    const deliveryLoc = [
      shippingAddress.address,
      shippingAddress.city,
      shippingAddress.state
    ]
      .filter(Boolean)
      .join(", ");

    await Transport.create({
      order: order._id,
      dealId: order.dealId,
      farmer: primaryFarmer,
      buyer: req.user._id,
      pickupLocation: pickupPoint,
      deliveryLocation: deliveryLoc,
      freightCharge: finalShipping,
      status: "available",
      notificationRead: false
    });

    // Clear buyer cart after checkout
    await Cart.findOneAndUpdate(
      { user: req.user._id },
      { items: [], totalPrice: 0 }
    );

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    console.error("Create order error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET BUYER ORDERS
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .populate("items.farmer", "name phone city state farmName")
      .populate("transporter", "name phone vehicleType vehicleNumber")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET FARMER CONFIRMED DEALS + TOTAL SALES
export const getFarmerDeals = async (req, res) => {
  try {
    const orders = await Order.find({ "items.farmer": req.user._id })
      .populate("buyer", "name email phone city state")
      .populate("transporter", "name phone vehicleType vehicleNumber")
      .sort({ createdAt: -1 });

    const deals = orders.map((order) => {
      const farmerItems = order.items.filter(
        (item) => item.farmer.toString() === req.user._id.toString()
      );
      const farmerTotal = farmerItems.reduce((sum, item) => sum + item.total, 0);

      return {
        _id: order._id,
        dealId: order.dealId,
        createdAt: order.createdAt,
        items: farmerItems,
        totalAmount: farmerTotal,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        buyerName: order.buyerName || order.buyer?.name || "Buyer",
        pickupPoint: order.pickupPoint,
        shippingAddress: order.shippingAddress,
        status: order.status,
        transporter: order.transporter,
        trackingHistory: order.trackingHistory
      };
    });

    const totalSales = deals.reduce((sum, deal) => sum + deal.totalAmount, 0);

    res.status(200).json({
      success: true,
      count: deals.length,
      totalSales,
      deals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET SINGLE ORDER
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("buyer", "name email phone")
      .populate("items.farmer", "name phone city state farmName")
      .populate("transporter", "name phone vehicleType vehicleNumber");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// FARMER CONFIRM ORDER / UPDATE STATUS
export const confirmOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    order.status = "confirmed";
    order.trackingHistory.push({
      status: "confirmed",
      note: `Confirmed by ${req.user.name}`
    });
    await order.save();

    res.status(200).json({
      success: true,
      message: "Order confirmed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// RECEIVE PAYMENT (Farmer marks payment received)
export const receivePayment = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    order.paymentStatus = "paid";
    order.trackingHistory.push({
      status: order.status,
      note: `Payment marked received by ${req.user.name}`
    });
    await order.save();

    res.status(200).json({
      success: true,
      message: "Payment marked as received",
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET ALL ORDERS (Admin)
export const getAllOrders = async (_req, res) => {
  try {
    const orders = await Order.find()
      .populate("buyer", "name email phone")
      .populate("transporter", "name vehicleNumber")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};
