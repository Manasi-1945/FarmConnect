import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../utils/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("fc_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("fc_cart", JSON.stringify(items));
  }, [items]);

  // Sync cart from backend when signed in
  useEffect(() => {
    if (!isAuthenticated) return;
    api
      .get("/cart")
      .then((res) => {
        if (res.data?.success && res.data.cart?.items) {
          setItems(res.data.cart.items);
        }
      })
      .catch(() => {
        // Keep local cart when API is offline
      });
  }, [isAuthenticated]);

  const addToCart = async (product, qty = 1) => {
    const productId = product._id || product.product;
    const quantity = Math.max(1, Number(qty));

    setItems((prev) => {
      const existing = prev.find((i) => (i.product?._id || i.product) === productId);
      if (existing) {
        return prev.map((i) =>
          (i.product?._id || i.product) === productId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [
        ...prev,
        {
          product: productId,
          farmer: product.farmer?._id || product.farmer,
          name: product.name,
          description: product.description || "",
          image: product.image || "/images/bhendi.svg",
          price: Number(product.price),
          quantity,
          unit: product.unit || "kg"
        }
      ];
    });

    toast.success(`${product.name} added to cart`);

    if (isAuthenticated) {
      try {
        await api.post("/cart", { productId, quantity });
      } catch {
        // Local cart already updated
      }
    }
  };

  const updateQuantity = async (productId, quantity) => {
    const qty = Number(quantity);
    if (qty <= 0) {
      return removeFromCart(productId);
    }

    setItems((prev) =>
      prev.map((i) =>
        (i.product?._id || i.product) === productId ? { ...i, quantity: qty } : i
      )
    );

    if (isAuthenticated) {
      try {
        await api.put(`/cart/${productId}`, { quantity: qty });
      } catch {
        // Keep local state
      }
    }
  };

  const removeFromCart = async (productId) => {
    setItems((prev) =>
      prev.filter((i) => (i.product?._id || i.product) !== productId)
    );
    toast.info("Item removed from cart");

    if (isAuthenticated) {
      try {
        await api.delete(`/cart/${productId}`);
      } catch {
        // Keep local state
      }
    }
  };

  const clearCart = async () => {
    setItems([]);
    localStorage.removeItem("fc_cart");
    if (isAuthenticated) {
      try {
        await api.delete("/cart");
      } catch {
        // Keep local state
      }
    }
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        totalPrice,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
