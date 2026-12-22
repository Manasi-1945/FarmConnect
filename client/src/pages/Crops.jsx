import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import api from "../utils/api";
import { SAMPLE_PRODUCTS } from "../utils/sampleData";
import { useCart } from "../context/CartContext";
import CropCard from "../components/CropCard";

const CATEGORIES = ["Vegetables", "Nuts", "Fruits", "Grains"];
const LABELS = ["Organic", "Non-GMO"];
const COLORS = ["Green", "Red", "Orange", "Yellow", "Brown"];
const QUANTITIES = [10, 30, 70, 120];

function Crops() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const { addToCart, items } = useCart();

  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [loading, setLoading] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLabels, setSelectedLabels] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedMinQty, setSelectedMinQty] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState("new");

  useEffect(() => {
    setLoading(true);
    api
      .get("/products")
      .then((res) => {
        if (res.data?.success && res.data.products?.length > 0) {
          setProducts(res.data.products);
        }
      })
      .catch(() => {
        // Fallback to local sample dataset when API is offline
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleValue = (list, setList, value) => {
    setList(
      list.includes(value) ? list.filter((i) => i !== value) : [...list, value]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedLabels([]);
    setSelectedColors([]);
    setSelectedMinQty(0);
    setMaxPrice(1000);
    setSortBy("new");
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.label?.toLowerCase().includes(q) ||
          p.location?.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedLabels.length > 0) {
      result = result.filter((p) => selectedLabels.includes(p.labelType));
    }
    if (selectedColors.length > 0) {
      result = result.filter((p) => selectedColors.includes(p.color));
    }
    if (selectedMinQty > 0) {
      result = result.filter((p) => Number(p.quantity) >= selectedMinQty);
    }
    result = result.filter((p) => Number(p.price) <= maxPrice);

    if (sortBy === "price_asc") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "rating") {
      result.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }

    return result;
  }, [
    products,
    searchQuery,
    selectedCategories,
    selectedLabels,
    selectedColors,
    selectedMinQty,
    maxPrice,
    sortBy
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Filter Sidebar matching report Page 15 screenshot */}
        <aside className="w-full md:w-52 shrink-0 space-y-6">
          <div>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-black text-white text-xs font-medium px-4 py-1.5 rounded-md hover:bg-gray-800 transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>

          {/* Category */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Category</h3>
            <div className="space-y-1.5 text-xs text-gray-700">
              {CATEGORIES.map((cat) => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() =>
                      toggleValue(selectedCategories, setSelectedCategories, cat)
                    }
                    className="rounded border-gray-300"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Label */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Label</h3>
            <div className="space-y-1.5 text-xs text-gray-700">
              {LABELS.map((lbl) => (
                <label key={lbl} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedLabels.includes(lbl)}
                    onChange={() =>
                      toggleValue(selectedLabels, setSelectedLabels, lbl)
                    }
                    className="rounded border-gray-300"
                  />
                  <span>{lbl}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Price</h3>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="fc-slider"
              />
              <span className="text-xs text-gray-700 shrink-0 font-medium">
                ₹{maxPrice}
              </span>
            </div>
          </div>

          {/* Color */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Color</h3>
            <div className="space-y-1.5 text-xs text-gray-700">
              {COLORS.map((clr) => (
                <label key={clr} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedColors.includes(clr)}
                    onChange={() =>
                      toggleValue(selectedColors, setSelectedColors, clr)
                    }
                    className="rounded border-gray-300"
                  />
                  <span>{clr}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Quantity</h3>
            <div className="space-y-1.5 text-xs text-gray-700">
              {QUANTITIES.map((qty) => (
                <label key={qty} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedMinQty === qty}
                    onChange={() =>
                      setSelectedMinQty(selectedMinQty === qty ? 0 : qty)
                    }
                    className="rounded border-gray-300"
                  />
                  <span>{qty}+</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Product Area */}
        <section className="flex-1 min-w-0">
          {/* Sort bar + Cart count pill matching report Page 15 screenshot */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {[
              { key: "new", label: "New" },
              { key: "price_asc", label: "Price ascending" },
              { key: "price_desc", label: "Price descending" },
              { key: "rating", label: "Rating" }
            ].map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setSortBy(btn.key)}
                className={`text-xs font-medium px-4 py-2 rounded-md transition cursor-pointer ${
                  sortBy === btn.key
                    ? "bg-black text-white ring-2 ring-green-600/30"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Black Cart Badge Button */}
          <div className="mb-5">
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 bg-black text-white text-xs font-semibold px-4 py-2 rounded-md hover:bg-gray-800 transition"
            >
              <FaShoppingCart />
              <span>{items.length}</span>
            </Link>
          </div>

          {searchQuery && (
            <p className="text-sm text-gray-600 mb-4">
              Showing results for <strong>&ldquo;{searchQuery}&rdquo;</strong>
            </p>
          )}

          {loading ? (
            <div className="py-16 text-center text-gray-500 text-sm">
              Loading fresh crops...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-gray-300 rounded-lg">
              <p className="text-gray-600 text-sm mb-3">
                No crops match your selected filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="bg-black text-white text-xs px-4 py-2 rounded-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <CropCard
                  key={product._id}
                  product={product}
                  onAddToCart={(p) => addToCart(p, 1)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Crops;
