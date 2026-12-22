import User from "../models/User.js";
import Product from "../models/Product.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const buildUserPayload = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  address: user.address,
  city: user.city,
  state: user.state,
  pincode: user.pincode,
  region: user.region,
  farmName: user.farmName,
  bio: user.bio,
  vehicleType: user.vehicleType,
  vehicleNumber: user.vehicleNumber,
  profileImage: user.profileImage,
  rating: user.rating,
  isVerified: user.isVerified
});

// REGISTER USER
export const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      role,
      address,
      city,
      state,
      pincode,
      region,
      farmName,
      bio,
      vehicleType,
      vehicleNumber
    } = req.body || {};

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters"
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const allowedRoles = ["farmer", "buyer", "transporter"];
    const assignedRole = allowedRoles.includes(role) ? role : "buyer";

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      password: hashedPassword,
      role: assignedRole,
      address: address || "",
      city: city || "",
      state: state || "",
      pincode: pincode || "",
      region: region || "",
      farmName: farmName || "",
      bio: bio || "",
      vehicleType: vehicleType || "",
      vehicleNumber: vehicleNumber || "",
      profileImage:
        assignedRole === "farmer"
          ? "/images/farmer-1.svg"
          : assignedRole === "transporter"
          ? "/images/transporter-truck.svg"
          : "/images/wholesaler-avatar.svg"
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      user: buildUserPayload(user)
    });
  } catch (error) {
    console.error("Registration error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// LOGIN USER (supports Email OR Phone Number)
export const loginUser = async (req, res) => {
  try {
    const { email, identifier, password, role } = req.body || {};
    const loginId = (identifier || email || "").trim();

    if (!loginId || !password) {
      return res.status(400).json({
        success: false,
        message: "Email or phone number and password are required"
      });
    }

    const query = loginId.includes("@")
      ? { email: loginId.toLowerCase() }
      : { phone: loginId };

    const user = await User.findOne(query);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/phone or password"
      });
    }

    if (role && role !== "any" && user.role !== role && user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: `This account is registered as a ${user.role}. Please switch to the ${user.role} login tab.`
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/phone or password"
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: buildUserPayload(user)
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET CURRENT USER PROFILE
export const getProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: buildUserPayload(req.user)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "address",
      "city",
      "state",
      "pincode",
      "region",
      "farmName",
      "bio",
      "vehicleType",
      "vehicleNumber",
      "profileImage"
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    }).select("-password");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: buildUserPayload(user)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// LIST ALL FARMERS (public directory)
export const getFarmers = async (req, res) => {
  try {
    const { region, search } = req.query;
    const filter = { role: "farmer" };

    if (region && region !== "All") {
      filter.region = { $regex: region, $options: "i" };
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
        { farmName: { $regex: search, $options: "i" } }
      ];
    }

    const farmers = await User.find(filter)
      .select("-password")
      .sort({ rating: -1, createdAt: -1 });

    const farmersWithCounts = await Promise.all(
      farmers.map(async (farmer) => {
        const cropCount = await Product.countDocuments({
          farmer: farmer._id,
          status: "available"
        });
        return {
          ...buildUserPayload(farmer),
          cropCount
        };
      })
    );

    return res.status(200).json({
      success: true,
      count: farmersWithCounts.length,
      farmers: farmersWithCounts
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET SINGLE FARMER + THEIR LISTED CROPS
export const getFarmerById = async (req, res) => {
  try {
    const farmer = await User.findOne({
      _id: req.params.id,
      role: "farmer"
    }).select("-password");

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found"
      });
    }

    const products = await Product.find({ farmer: farmer._id }).sort({
      createdAt: -1
    });

    return res.status(200).json({
      success: true,
      farmer: buildUserPayload(farmer),
      products
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET ALL USERS (admin only)
export const getAllUsers = async (_req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: users.length,
      users: users.map(buildUserPayload)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// REQUEST PASSWORD RESET (placeholder token workflow)
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please provide your registered email address"
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Password reset instructions have been prepared for your registered email."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};
