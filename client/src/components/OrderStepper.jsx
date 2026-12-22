import { FaShoppingCart, FaTruck, FaCreditCard } from "react-icons/fa";

function OrderStepper({ activeStep = 1 }) {
  const steps = [
    { id: 1, label: "Cart", icon: FaShoppingCart },
    { id: 2, label: "Shipping", icon: FaTruck },
    { id: 3, label: "Payment", icon: FaCreditCard }
  ];

  return (
    <div className="flex items-center justify-center gap-0 max-w-md mx-auto mb-8">
      {steps.map((step, idx) => {
        const Icon = step.icon;
        const isActive = activeStep >= step.id;
        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <Icon
                className={`text-xl mb-1 ${
                  isActive ? "text-green-600" : "text-gray-400"
                }`}
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? "text-green-700" : "text-gray-500"
                }`}
              >
                {step.label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`w-16 sm:w-20 h-0.5 mx-3 mb-4 ${
                  activeStep > step.id ? "bg-green-600" : "bg-gray-300"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default OrderStepper;
