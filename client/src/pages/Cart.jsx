import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();
  const { items, totalPrice, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 min-h-[calc(100vh-260px)]">
      {/* Centered heading matching report Page 16 screenshot */}
      <h1 className="text-2xl font-bold text-center text-gray-900 mb-8">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-12 text-center shadow-xs">
          <p className="text-gray-600 text-sm mb-5">Your cart is currently empty.</p>
          <Link
            to="/crops"
            className="inline-block bg-black text-white text-sm font-medium px-6 py-2.5 rounded-md hover:bg-gray-800 transition"
          >
            Browse Crops
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => {
            const id = item.product?._id || item.product;
            return (
              <div
                key={id}
                className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={item.image || "/images/tomato.svg"}
                    alt={item.name}
                    className="w-16 h-16 rounded-md object-contain bg-gray-50 p-1 shrink-0"
                  />
                  <div>
                    <h2 className="font-semibold text-gray-900 text-sm">
                      {item.name}
                    </h2>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Price: ₹{item.price}
                    </p>
                  </div>
                </div>

                {/* Controls matching Page 16: black - qty + Delete */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQuantity(id, item.quantity - 1)}
                    className="w-7 h-7 bg-black text-white text-xs font-bold rounded hover:bg-gray-800 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(id, item.quantity + 1)}
                    className="w-7 h-7 bg-black text-white text-xs font-bold rounded hover:bg-gray-800 cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(id)}
                    className="ml-2 bg-black text-white text-xs font-medium px-3 py-1.5 rounded hover:bg-gray-800 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}

          {/* Total Price bar matching Page 16 */}
          <div className="bg-gray-100 rounded-md px-5 py-3 text-right">
            <p className="text-sm font-bold text-gray-900">
              Total Price: ₹{totalPrice}
            </p>
          </div>

          {/* Full-width black Confirm Order button */}
          <button
            type="button"
            onClick={() => navigate("/checkout")}
            className="w-full bg-black text-white text-sm font-semibold py-3 rounded-md hover:bg-gray-800 transition cursor-pointer"
          >
            Confirm Order
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
