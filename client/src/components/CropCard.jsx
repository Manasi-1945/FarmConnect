import { Link } from "react-router-dom";

function CropCard({ product, onAddToCart }) {
  const id = product._id || product.id;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between shadow-xs hover:shadow-md transition">
      <div>
        <div className="w-full h-44 bg-gray-50 rounded-md flex items-center justify-center overflow-hidden mb-4">
          <img
            src={product.image || "/images/bhendi.svg"}
            alt={product.name}
            className="w-full h-full object-contain p-2"
          />
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2">
          {product.name}
        </h3>

        <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-4">
          {product.description}
        </p>

        <div className="space-y-1 text-xs text-gray-800 mb-4">
          <p>
            <span className="font-semibold">Price:</span> ₹
            {Number(product.price).toFixed(1)}
          </p>
          <p>
            <span className="font-semibold">Label:</span>{" "}
            {product.label || product.labelType}
          </p>
          <p>
            <span className="font-semibold">Color:</span> {product.color}
          </p>
          <p>
            <span className="font-semibold">Quantity:</span> {product.quantity}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2">
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="flex-1 bg-black text-white text-xs font-medium py-2.5 px-3 rounded-md hover:bg-gray-800 transition cursor-pointer"
        >
          Add to Cart
        </button>
        <Link
          to={`/crops/${id}`}
          className="flex-1 bg-black text-white text-xs font-medium py-2.5 px-3 rounded-md text-center hover:bg-gray-800 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CropCard;
