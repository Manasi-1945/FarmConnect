import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaMapMarkerAlt, FaStar, FaLeaf } from "react-icons/fa";
import api from "../utils/api";
import { SAMPLE_PRODUCTS } from "../utils/sampleData";
import { useCart } from "../context/CartContext";

function CropDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        if (res.data?.success) {
          setProduct(res.data.product);
          setSimilar(res.data.similarByFarmers || []);
        }
      })
      .catch(() => {
        const found =
          SAMPLE_PRODUCTS.find((p) => p._id === id) || SAMPLE_PRODUCTS[0];
        setProduct(found);
        setSimilar(
          SAMPLE_PRODUCTS.filter(
            (p) => p._id !== found._id && p.cropKey === found.cropKey
          )
        );
      });
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-gray-500">
        Loading crop details...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <Link
        to="/crops"
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-black mb-6"
      >
        <FaArrowLeft />
        Back to Crops
      </Link>

      <div className="grid md:grid-cols-2 gap-8 bg-white border border-gray-200 rounded-xl p-6 shadow-xs">
        <div className="bg-gray-50 rounded-lg flex items-center justify-center p-6 min-h-[280px]">
          <img
            src={product.image || "/images/bhendi.svg"}
            alt={product.name}
            className="max-h-72 object-contain"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full">
                <FaLeaf className="text-[10px]" />
                {product.labelType || "Organic"}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-medium">
                <FaStar />
                {Number(product.rating || 4.7).toFixed(1)} ({product.reviewCount || 24} reviews)
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              {product.name}
            </h1>

            <p className="text-2xl font-bold text-green-700 mb-4">
              ₹{Number(product.price).toFixed(2)}{" "}
              <span className="text-sm font-normal text-gray-500">
                / {product.unit || "kg"}
              </span>
            </p>

            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 p-4 rounded-lg border border-gray-100 mb-5">
              <p>
                <span className="font-semibold">Category:</span> {product.category}
              </p>
              <p>
                <span className="font-semibold">Label:</span> {product.label}
              </p>
              <p>
                <span className="font-semibold">Color:</span> {product.color}
              </p>
              <p>
                <span className="font-semibold">Available Qty:</span> {product.quantity}{" "}
                {product.unit || "kg"}
              </p>
            </div>

            {product.farmer && (
              <div className="border border-gray-200 rounded-lg p-3 mb-5 flex items-center gap-3">
                <img
                  src={product.farmer.profileImage || "/images/farmer-1.svg"}
                  alt={product.farmer.name}
                  className="w-12 h-12 rounded-full object-cover bg-gray-100"
                />
                <div className="text-xs">
                  <p className="font-bold text-gray-900">{product.farmer.name}</p>
                  <p className="text-green-700">{product.farmer.farmName}</p>
                  <p className="text-gray-500 flex items-center gap-1 mt-0.5">
                    <FaMapMarkerAlt />
                    {product.location ||
                      [product.farmer.city, product.farmer.state]
                        .filter(Boolean)
                        .join(", ")}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 bg-black text-white text-sm rounded-l-md cursor-pointer"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                max={product.quantity}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                className="w-16 text-center text-sm py-2 outline-none"
              />
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.quantity, q + 1))}
                className="px-3 py-2 bg-black text-white text-sm rounded-r-md cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, qty)}
              className="flex-1 bg-black text-white text-sm font-semibold py-2.5 rounded-md hover:bg-gray-800 transition cursor-pointer"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Same Product by Various Farmers (from report Page 12 flowchart) */}
      <section className="mt-10">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Same Product by Various Farmers
        </h2>
        {similar.length === 0 ? (
          <p className="text-sm text-gray-500">
            Currently listed exclusively by {product.farmer?.name || "this farmer"}.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {similar.map((item) => (
              <div
                key={item._id}
                className="border border-gray-200 rounded-lg p-4 bg-white flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">{item.name}</h3>
                  <p className="text-xs text-green-700 font-medium mt-0.5">
                    {item.farmer?.name} · {item.farmer?.city}
                  </p>
                  <p className="text-sm font-bold mt-2">
                    ₹{Number(item.price).toFixed(2)} / {item.unit || "kg"}
                  </p>
                  <p className="text-xs text-gray-500">
                    Available: {item.quantity} {item.unit || "kg"}
                  </p>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => addToCart(item, 1)}
                    className="flex-1 bg-black text-white text-xs py-2 rounded-md cursor-pointer"
                  >
                    Add to Cart
                  </button>
                  <Link
                    to={`/crops/${item._id}`}
                    className="flex-1 border border-gray-300 text-xs py-2 rounded-md text-center hover:bg-gray-50"
                  >
                    Compare
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default CropDetails;
