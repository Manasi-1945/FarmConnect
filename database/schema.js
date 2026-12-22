// FarmConnect MongoDB Schema Validation & Indexes Script
// Run with: mongosh "mongodb://127.0.0.1:27017/farmconnect" database/schema.js

const dbName = "farmconnect";
const database = db.getSiblingDB(dbName);

// 1. USERS COLLECTION
database.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "phone", "password", "role"],
      properties: {
        name: { bsonType: "string", description: "Full name is required" },
        email: { bsonType: "string", description: "Unique lowercase email" },
        phone: { bsonType: "string", description: "Contact phone number" },
        password: { bsonType: "string", description: "Bcrypt hashed password" },
        role: {
          enum: ["farmer", "buyer", "transporter", "admin"],
          description: "User role for RBAC"
        },
        address: { bsonType: "string" },
        city: { bsonType: "string" },
        state: { bsonType: "string" },
        pincode: { bsonType: "string" },
        region: { bsonType: "string" },
        farmName: { bsonType: "string" },
        bio: { bsonType: "string" },
        vehicleType: { bsonType: "string" },
        vehicleNumber: { bsonType: "string" },
        profileImage: { bsonType: "string" },
        rating: { bsonType: "double" },
        isVerified: { bsonType: "bool" }
      }
    }
  }
});
database.users.createIndex({ email: 1 }, { unique: true });
database.users.createIndex({ phone: 1 });
database.users.createIndex({ role: 1, city: 1 });

// 2. PRODUCTS (CROPS) COLLECTION
database.createCollection("products", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["farmer", "name", "category", "price", "quantity"],
      properties: {
        farmer: { bsonType: "objectId", description: "Reference to users._id" },
        name: { bsonType: "string" },
        cropKey: { bsonType: "string" },
        category: {
          enum: ["Vegetables", "Fruits", "Nuts", "Grains", "Dairy", "Spices", "Other"]
        },
        label: { bsonType: "string" },
        labelType: { enum: ["Organic", "Non-GMO", "Conventional"] },
        color: { bsonType: "string" },
        description: { bsonType: "string" },
        price: { bsonType: "number", minimum: 0 },
        quantity: { bsonType: "number", minimum: 0 },
        unit: { bsonType: "string" },
        location: { bsonType: "string" },
        image: { bsonType: "string" },
        rating: { bsonType: "double" },
        reviewCount: { bsonType: "int" },
        status: { enum: ["available", "sold_out"] }
      }
    }
  }
});
database.products.createIndex({ name: "text", description: "text", label: "text" });
database.products.createIndex({ category: 1, price: 1 });
database.products.createIndex({ farmer: 1 });
database.products.createIndex({ cropKey: 1 });

// 3. CARTS COLLECTION
database.createCollection("carts", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["user", "items"],
      properties: {
        user: { bsonType: "objectId" },
        items: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["product", "quantity", "price"],
            properties: {
              product: { bsonType: "objectId" },
              name: { bsonType: "string" },
              description: { bsonType: "string" },
              image: { bsonType: "string" },
              price: { bsonType: "number", minimum: 0 },
              quantity: { bsonType: "number", minimum: 1 },
              unit: { bsonType: "string" },
              farmer: { bsonType: "objectId" }
            }
          }
        },
        totalPrice: { bsonType: "number", minimum: 0 }
      }
    }
  }
});
database.carts.createIndex({ user: 1 }, { unique: true });

// 4. ORDERS (CONFIRMED DEALS) COLLECTION
database.createCollection("orders", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["dealId", "buyer", "items", "totalAmount", "paymentMethod"],
      properties: {
        dealId: { bsonType: "string" },
        buyer: { bsonType: "objectId" },
        buyerName: { bsonType: "string" },
        items: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["product", "farmer", "name", "price", "quantity", "total"],
            properties: {
              product: { bsonType: "objectId" },
              farmer: { bsonType: "objectId" },
              name: { bsonType: "string" },
              price: { bsonType: "number" },
              quantity: { bsonType: "number" },
              total: { bsonType: "number" },
              image: { bsonType: "string" }
            }
          }
        },
        subtotal: { bsonType: "number" },
        shippingFee: { bsonType: "number" },
        discount: { bsonType: "number" },
        promoCode: { bsonType: "string" },
        totalAmount: { bsonType: "number" },
        paymentMethod: { enum: ["Cash on Delivery", "UPI"] },
        paymentStatus: { enum: ["pending", "paid", "failed"] },
        pickupPoint: { bsonType: "string" },
        shippingAddress: {
          bsonType: "object",
          properties: {
            fullName: { bsonType: "string" },
            phone: { bsonType: "string" },
            address: { bsonType: "string" },
            city: { bsonType: "string" },
            state: { bsonType: "string" },
            pincode: { bsonType: "string" }
          }
        },
        status: {
          enum: ["pending", "confirmed", "packed", "in_transit", "delivered", "cancelled"]
        },
        transporter: { bsonType: ["objectId", "null"] }
      }
    }
  }
});
database.orders.createIndex({ dealId: 1 }, { unique: true });
database.orders.createIndex({ buyer: 1, createdAt: -1 });
database.orders.createIndex({ "items.farmer": 1, createdAt: -1 });
database.orders.createIndex({ transporter: 1, status: 1 });

// 5. TRANSPORTS COLLECTION
database.createCollection("transports", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["order", "status"],
      properties: {
        order: { bsonType: "objectId" },
        dealId: { bsonType: "string" },
        transporter: { bsonType: ["objectId", "null"] },
        farmer: { bsonType: "objectId" },
        buyer: { bsonType: "objectId" },
        pickupLocation: { bsonType: "string" },
        deliveryLocation: { bsonType: "string" },
        vehicleType: { bsonType: "string" },
        vehicleNumber: { bsonType: "string" },
        estimatedDelivery: { bsonType: "date" },
        freightCharge: { bsonType: "number" },
        status: {
          enum: ["available", "assigned", "picked_up", "in_transit", "delivered", "cancelled"]
        },
        notificationRead: { bsonType: "bool" }
      }
    }
  }
});
database.transports.createIndex({ order: 1 }, { unique: true });
database.transports.createIndex({ transporter: 1, status: 1 });

// 6. ISSUES (FARMER PROBLEM REPORTS) COLLECTION
database.createCollection("issues", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["reportedBy", "title", "category", "description"],
      properties: {
        reportedBy: { bsonType: "objectId" },
        order: { bsonType: ["objectId", "null"] },
        title: { bsonType: "string" },
        category: {
          enum: ["payment", "logistics", "crop_quality", "buyer_dispute", "technical", "other"]
        },
        description: { bsonType: "string" },
        priority: { enum: ["low", "medium", "high"] },
        status: { enum: ["open", "in_review", "resolved"] },
        resolutionNote: { bsonType: "string" }
      }
    }
  }
});
database.issues.createIndex({ reportedBy: 1, status: 1 });

print("FarmConnect database schema and indexes created successfully.");
