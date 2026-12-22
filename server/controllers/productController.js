import Product from "../models/Product.js";

// ADD PRODUCT (Farmer)
export const addProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      label,
      labelType,
      color,
      description,
      price,
      quantity,
      unit,
      location,
      image,
      cropKey
    } = req.body;

    if (!name || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required product fields"
      });
    }

    const product = await Product.create({
      farmer: req.user._id,
      name: name.trim(),
      cropKey: (cropKey || name).toLowerCase().trim().replace(/\s+/g, "-"),
      category,
      label: label || `${labelType === "Non-GMO" ? "Fresh" : "Organic"} ${name}`,
      labelType: labelType || "Organic",
      color: color || "Green",
      description: description || "",
      price: Number(price),
      quantity: Number(quantity),
      unit: unit || "kg",
      location:
        location ||
        [req.user.city, req.user.state].filter(Boolean).join(", ") ||
        "Maharashtra",
      image: image || "/images/bhendi.svg",
      status: Number(quantity) > 0 ? "available" : "sold_out"
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product
    });
  } catch (error) {
    console.error("Add product error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET ALL PRODUCTS (with filtering, searching & sorting matching Crops UI)
export const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      labelType,
      color,
      minPrice,
      maxPrice,
      minQty,
      farmer,
      sort
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { label: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } }
      ];
    }

    if (category) {
      const categories = category.split(",").filter(Boolean);
      if (categories.length > 0) filter.category = { $in: categories };
    }

    if (labelType) {
      const labels = labelType.split(",").filter(Boolean);
      if (labels.length > 0) filter.labelType = { $in: labels };
    }

    if (color) {
      const colors = color.split(",").filter(Boolean);
      if (colors.length > 0) {
        filter.color = {
          $in: colors.map((c) => new RegExp(`^${c}$`, "i"))
        };
      }
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined && minPrice !== "") {
        filter.price.$gte = Number(minPrice);
      }
      if (maxPrice !== undefined && maxPrice !== "") {
        filter.price.$lte = Number(maxPrice);
      }
    }

    if (minQty !== undefined && minQty !== "") {
      filter.quantity = { $gte: Number(minQty) };
    }

    if (farmer) {
      filter.farmer = farmer;
    }

    let sortObj = { createdAt: -1 };
    if (sort === "price_asc") sortObj = { price: 1 };
    else if (sort === "price_desc") sortObj = { price: -1 };
    else if (sort === "rating") sortObj = { rating: -1 };
    else if (sort === "new") sortObj = { createdAt: -1 };

    const products = await Product.find(filter)
      .populate("farmer", "name email phone city state region farmName rating profileImage")
      .sort(sortObj);

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    console.error("Get products error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET FARMER'S OWN PRODUCTS
export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id }).sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET SINGLE PRODUCT + SIMILAR LISTINGS BY VARIOUS FARMERS
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "farmer",
      "name email phone city state region farmName rating profileImage"
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const similarByFarmers = await Product.find({
      _id: { $ne: product._id },
      $or: [
        { cropKey: product.cropKey },
        { name: { $regex: product.name, $options: "i" } }
      ]
    })
      .populate("farmer", "name city state region farmName rating")
      .sort({ price: 1 });

    res.status(200).json({
      success: true,
      product,
      similarByFarmers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// UPDATE PRODUCT (Farmer)
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (
      product.farmer.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own products"
      });
    }

    const updates = { ...req.body };
    if (updates.quantity !== undefined) {
      updates.status = Number(updates.quantity) > 0 ? "available" : "sold_out";
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// DELETE PRODUCT (Farmer)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (
      product.farmer.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own products"
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};
