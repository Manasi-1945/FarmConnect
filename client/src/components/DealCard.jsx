function DealCard({ deal, onConfirm, onMarkPaid }) {
  const formattedDate = deal.createdAt
    ? new Date(deal.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "27 April 2025";

  const deliveryText = [
    deal.shippingAddress?.address,
    deal.shippingAddress?.city,
    deal.shippingAddress?.state
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between">
      <div>
        {/* Deal header matching Page 17 screenshot */}
        <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-gray-100">
          <h3 className="text-green-600 font-bold text-base leading-snug break-all">
            Deal #{deal.dealId}
          </h3>
          <span className="text-xs text-gray-400 text-right shrink-0 whitespace-pre-line">
            {formattedDate.replace(" ", "\n")}
          </span>
        </div>

        {/* Itemized crops */}
        <div className="space-y-4 mb-4">
          {deal.items?.map((item, idx) => (
            <div key={idx} className="text-xs text-gray-800 space-y-0.5">
              <p>
                <span className="font-semibold">Crop:</span> {item.name}
              </p>
              <p>
                <span className="font-semibold">Price:</span> ₹{item.price}
              </p>
              <p>
                <span className="font-semibold">Quantity:</span> {item.quantity}
              </p>
              <p>
                <span className="font-semibold">Total:</span> ₹{item.total}
              </p>
            </div>
          ))}
        </div>

        {/* Order metadata */}
        <div className="text-xs text-gray-800 space-y-1 border-t border-gray-100 pt-3">
          <p>
            <span className="font-semibold">Total Amount:</span> ₹
            {deal.totalAmount}
          </p>
          <p>
            <span className="font-semibold">Payment Method:</span>{" "}
            {deal.paymentMethod}
          </p>
          <p>
            <span className="font-semibold">Buyer:</span> {deal.buyerName}
          </p>
          <p>
            <span className="font-semibold">Pickup:</span>{" "}
            {deal.pickupPoint || "Warehouse"}
          </p>
          <p>
            <span className="font-semibold">Delivery:</span> {deliveryText}
          </p>
        </div>
      </div>

      {/* Status & Actions */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
              deal.status === "delivered"
                ? "bg-green-100 text-green-700"
                : deal.status === "in_transit"
                ? "bg-blue-100 text-blue-700"
                : deal.status === "confirmed"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {deal.status?.replace("_", " ")}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
              deal.paymentStatus === "paid"
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {deal.paymentStatus}
          </span>
        </div>

        <div className="flex gap-2">
          {deal.status === "pending" && onConfirm && (
            <button
              type="button"
              onClick={() => onConfirm(deal._id)}
              className="text-[11px] bg-green-600 text-white px-2.5 py-1 rounded hover:bg-green-700 cursor-pointer"
            >
              Confirm Order
            </button>
          )}
          {deal.paymentStatus !== "paid" && onMarkPaid && (
            <button
              type="button"
              onClick={() => onMarkPaid(deal._id)}
              className="text-[11px] bg-black text-white px-2.5 py-1 rounded hover:bg-gray-800 cursor-pointer"
            >
              Receive Payment
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default DealCard;
