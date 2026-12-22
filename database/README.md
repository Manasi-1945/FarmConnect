# FarmConnect MongoDB Database

This folder contains the complete MongoDB database schema definition, index setup script, and Extended JSON seed/export files for **FarmConnect** (`farmconnect` database).

## Collections

| Collection | File | Purpose |
| --- | --- | --- |
| `users` | `users.json` | Farmers, buyers (wholesalers), transporters, and admins with role-based access |
| `products` | `products.json` | Crop listings with category, Organic/Non-GMO label, color, price, quantity, rating, and `cropKey` for cross-farmer price comparison |
| `carts` | `carts.json` | Persisted shopping carts for buyers/wholesalers |
| `orders` | `orders.json` | Placed orders & farmer confirmed deals (`dealId`, itemized crops, COD/UPI payment, shipping & pickup) |
| `transports` | `transports.json` | Transporter assignments, delivery routes, notifications, and tracking history |
| `issues` | `issues.json` | Farmer problem reports (`Update Problem` workflow) and resolution status |

## Option 1: Seed with Node.js / Mongoose (Recommended)

From `server/`:

```bash
npm run seed
```

This connects to `MONGO_URI` from `server/.env`, clears demo collections if requested (`--reset`), hashes demo passwords using `bcryptjs`, and imports all documents consistently.

### Demo Login Credentials (created by `npm run seed`)

| Role | Email | Password |
| --- | --- | --- |
| Farmer | `rajesh.patil@farmconnect.in` | `farm1234` |
| Farmer | `sunita.jadhav@farmconnect.in` | `farm1234` |
| Buyer / Wholesaler | `kriti.patil@farmconnect.in` | `buyer1234` |
| Transporter | `vikram.shinde@farmconnect.in` | `trans1234` |
| Admin | `admin@farmconnect.in` | `admin1234` |

## Option 2: Create Schema & Import with `mongosh` / `mongoimport`

```bash
# 1. Create validated collections and indexes
mongosh "mongodb://127.0.0.1:27017/farmconnect" database/schema.js

# 2. Import JSON collections
mongoimport --db farmconnect --collection users --file database/users.json --jsonArray
mongoimport --db farmconnect --collection products --file database/products.json --jsonArray
mongoimport --db farmconnect --collection carts --file database/carts.json --jsonArray
mongoimport --db farmconnect --collection orders --file database/orders.json --jsonArray
mongoimport --db farmconnect --collection transports --file database/transports.json --jsonArray
mongoimport --db farmconnect --collection issues --file database/issues.json --jsonArray
```

> **Note:** When importing `users.json` directly via `mongoimport`, passwords use bcrypt hashes generated for the demo passwords listed above. Running `server/seed/seed.js` automatically generates fresh bcrypt hashes for your local environment.

## Relationships

- `products.farmer` → `users._id`
- `carts.user` → `users._id`, `carts.items[].product` → `products._id`
- `orders.buyer` → `users._id`, `orders.transporter` → `users._id`
- `orders.items[].product` → `products._id`, `orders.items[].farmer` → `users._id`
- `transports.order` → `orders._id`, `transports.transporter` → `users._id`
- `issues.reportedBy` → `users._id`, `issues.order` → `orders._id`
