import React from "react";

const PhoneDetail = ({ product, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="relative bg-white rounded-lg shadow-xl max-w-3xl w-full p-6">
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-auto rounded-lg object-cover shadow-md"
          />

          {/* Phone details */}
          <div className="space-y-3 text-gray-800">
            <h3 className="text-2xl font-bold text-blue-600">
              {product.name}
            </h3>
            <p className="text-lg font-semibold text-green-600">
              Giá bán: {product.price} VND
            </p>
            <p><span className="font-medium">Màn hình:</span> {product.screen}</p>
            <p><span className="font-medium">Camera trước:</span> {product.frontCamera}</p>
            <p><span className="font-medium">Camera sau:</span> {product.backCamera}</p>
            <p><span className="font-medium">Thông tin:</span> {product.desc}</p>
            <p><span className="font-medium">Hãng:</span> {product.type}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneDetail;