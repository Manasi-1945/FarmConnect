# FarmConnect: E-Commerce Website for Farmer

**FarmConnect** is a full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) e-commerce platform that connects farmers, wholesale buyers, and transporters in a transparent, direct-to-buyer agricultural marketplace.

Eliminating middlemen enables farmers to earn fair prices, buyers to discover fresh produce directly from regional growers, and transporters to coordinate farm-to-market deliveries efficiently.

---

## Tech Stack (MERN)

- **MongoDB** — Document database storing users, crop listings, carts, orders/confirmed deals, transport jobs, and issue reports (with JSON Schema validation & seed datasets in [`database/`](./database))
- **Express.js** — RESTful backend API with JWT authentication and role-based access control (RBAC)
- **React.js (Vite + Tailwind CSS)** — Responsive frontend replicating the FarmConnect marketplace, auth portals, cart, checkout, confirmed deals, and logistics UI
- **Node.js** — Server runtime powering API controllers, Mongoose models, and database seeding scripts

---

## Key Features

### Role-Based Ecosystem
- **Farmer**
  - Register & login with **Email or Phone Number**
  - Add, update, and delete crop listings with pricing, organic/non-GMO label, color, and stock quantity
  - View **Confirmed Deals** dashboard with **Total Sales** summary and itemized order cards
  - Confirm pending orders, mark payments received, and submit problem reports (`Update Problem`)
- **Buyer / Wholesaler**
  - Dedicated Wholesaler login with inline format validation
  - Browse crops marketplace with live search, multi-facet filters (**Category**, **Label**, **Price range up to ₹1000**, **Color**, **Quantity**), and sorting (**New**, **Price ascending**, **Price descending**, **Rating**)
  - Compare the **same product by various farmers** on the Crop Details page
  - Manage shopping cart (`-` / `+` quantity, delete, total price)
  - 3-step Checkout (`Cart` → `Shipping` → `Payment`) supporting **Cash on Delivery**, **UPI / Google Pay**, and promo codes (`FARM10`, `FRESH50`, `DIRECT15`)
  - Track placed orders and live delivery statuses
- **Transporter**
  - Receive new order notifications automatically when buyers check out
  - Accept available pickup jobs and update delivery status (`Picked Up` → `In Transit` → `Delivered`)
- **Admin**
  - Overview metrics for users, listed crops, orders, and reported issues

---

## Architecture Flowchart

```mermaid
flowchart TD
    A["(Farmer, User, Transporter)"] --> B{Registered?}
    B -- No --> C[Register]
    B -- Yes --> D[Login]
    C --> D
    D --> F{Role}
    F --> F1[Farmer]
    F --> F2[User / Wholesaler]
    F --> F3[Transporter]

    F1 --> F1a[Add / Update Product]
    F1 --> F1b[Check & Confirm Order]
    F1 --> F1c[Receive Payment]
    F1 --> F1d[Update Problem]

    F2 --> F2a[Search & Apply Filters]
    F2 --> F2b[See Same Product by Various Farmers]
    F2 --> F2c[Cart & Checkout / Place Order]

    F3 --> F3a[Order Notifications & Available Jobs]
    F3 --> F3b[Supplying Products & Live Status]
```

---

## Folder Structure

```text
FarmConnect/
├── client/                     # React + Vite + Tailwind CSS Frontend
│   ├── public/images/          # Local SVG illustrations (hero, auth, farmers, crops)
│   ├── src/
│   │   ├── components/         # Navbar, Footer, CropCard, DealCard, OrderStepper, ProtectedRoute
│   │   ├── context/            # AuthContext, CartContext
│   │   ├── pages/              # Home, Crops, CropDetails, Farmers, Cart, Checkout, About
│   │   │   ├── auth/           # Login, Register, ForgotPassword
│   │   │   ├── farmer/         # FarmerDashboard (Confirmed Deals, My Crops, Update Problem)
│   │   │   ├── buyer/          # BuyerDashboard (My Orders)
│   │   │   ├── transporter/    # TransporterDashboard (Notifications & Deliveries)
│   │   │   └── admin/          # AdminDashboard
│   │   └── utils/              # Axios API helper & offline preview dataset
│   ├── .env.example
│   └── package.json
├── server/                     # Node.js + Express + Mongoose Backend
│   ├── config/db.js            # MongoDB connection setup
│   ├── controllers/            # auth, product, cart, order, transport, issue
│   ├── middleware/             # authMiddleware (JWT), roleMiddleware (RBAC), errorMiddleware
│   ├── models/                 # User, Product, Cart, Order, Transport, Issue
│   ├── routes/                 # Express REST route definitions
│   ├── seed/seed.js            # Database seeding script (reads database/*.json)
│   ├── server.js               # Express entry point
│   ├── .env.example
│   └── package.json
├── database/                   # MongoDB schema & collection seed files
│   ├── schema.js               # mongosh $jsonSchema validators & indexes
│   ├── users.json              # Farmers, buyers, transporters, admin
│   ├── products.json           # Regional crop listings
│   ├── carts.json              # Sample shopping cart
│   ├── orders.json             # Sample confirmed deals
│   ├── transports.json         # Sample logistics records
│   ├── issues.json             # Sample farmer issue reports
│   └── README.md               # Database documentation & mongoimport commands
├── .gitignore
└── README.md
```

---

## API Endpoints

| Module | Method | Endpoint | Access | Description |
| --- | --- | --- | --- | --- |
| Auth | `POST` | `/api/auth/register` | Public | Register Farmer / Buyer / Transporter |
| Auth | `POST` | `/api/auth/login` | Public | Login with Email or Phone Number |
| Auth | `GET` / `PUT` | `/api/auth/profile` | Auth | Get or update user profile |
| Auth | `GET` | `/api/auth/farmers` | Public | Regional farmers directory |
| Auth | `GET` | `/api/auth/farmers/:id` | Public | Single farmer profile & listed crops |
| Products | `GET` | `/api/products` | Public | List crops with filter, search, and sort |
| Products | `GET` | `/api/products/:id` | Public | Crop details + same product by various farmers |
| Products | `GET` | `/api/products/farmer/my-products` | Farmer | Farmer's own listings |
| Products | `POST` / `PUT` / `DELETE` | `/api/products/:id?` | Farmer | Create, update, delete crop |
| Cart | `GET` / `POST` / `DELETE` | `/api/cart` | Auth | Get cart, add item, or clear cart |
| Cart | `PUT` / `DELETE` | `/api/cart/:productId` | Auth | Update item quantity or remove item |
| Orders | `POST` | `/api/orders/promo/validate` | Public | Validate promo code (`FARM10`, `FRESH50`) |
| Orders | `POST` | `/api/orders` | Buyer | Place order & create transport job |
| Orders | `GET` | `/api/orders/my-orders` | Auth | Buyer order history & tracking |
| Orders | `GET` | `/api/orders/farmer/deals` | Farmer | Confirmed deals & total sales |
| Orders | `PUT` | `/api/orders/:id/confirm` | Farmer | Confirm buyer order |
| Orders | `PUT` | `/api/orders/:id/payment` | Farmer | Mark payment received |
| Transport | `GET` | `/api/transport/available` | Auth | Available pickup notifications |
| Transport | `GET` | `/api/transport/my-deliveries` | Transporter | Assigned deliveries |
| Transport | `PUT` | `/api/transport/:id/accept` | Transporter | Accept delivery job |
| Transport | `PUT` | `/api/transport/:id/status` | Transporter | Update status (`picked_up`, `in_transit`, `delivered`) |
| Issues | `GET` / `POST` | `/api/issues` | Auth | View or submit farmer problem reports |

---

## Local Setup

### 1. Environment Variables
Copy the example environment files and configure your MongoDB URI & JWT secret:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### 2. Install Dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 3. Seed MongoDB Database

```bash
cd server
npm run seed
# To wipe and re-seed from database/*.json:
npm run seed:reset
```

See [`database/README.md`](./database/README.md) for demo login credentials and direct `mongosh` / `mongoimport` instructions.

### 4. Run the Application

```bash
# Terminal 1 — Backend API (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — React Frontend (http://localhost:5173)
cd client
npm run dev
```

---

## Project Team

Submitted in partial fulfillment for the award of **Bachelor of Technology in Computer Science and Engineering (AIML & Data Science)** at **KIT's College of Engineering (Autonomous), Kolhapur** (May 2025).

| Roll No | Name | PRN No |
| --- | --- | --- |
| 27 | Aditya Tiwade | 2324000285 |
| 65 | Richa Bajari | 2324000731 |
| 69 | Swarda Naik | 2324001048 |
| 72 | Manasi Khade | 2425010015 |

**Supervisor:** Mr. Deepak Dattawadkar (Assistant Professor, Dept. of CSE - AIML & DS)  
**Head of Department:** Dr. Uma P. Gurav (Associate Professor, Dept. of CSE - AIML & DS)
