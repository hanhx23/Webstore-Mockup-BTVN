import React from "react";

const PopupCart = ({ cartList, onCloseCart, onChangeQuantity, countItemCart, onCheckout }) => {
  const totalPrice = cartList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative">

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-700">🛒 Giỏ hàng</h3>
          <p className="mr-5 text-gray-600">Cart ({countItemCart})</p>
        </div>
        <button
          className="text-2xl text-gray-500 hover:text-gray-700 absolute top-4 right-4"
          onClick={onCloseCart}
        >
          ×
        </button>

        {/* Body */}
        <div className="px-6 py-4 max-h-[60vh] space-y-3 overflow-y-auto">
          {cartList.length === 0 ? (
            <p className="text-center text-gray-500">Chưa có sản phẩm nào</p>
          ) : (
            cartList.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border rounded-2xl p-4 shadow-sm"
              >
                <img
                  className="w-16 h-16 object-cover rounded-lg"
                  src={item.img}
                  alt={item.name}
                />
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {item.price.toLocaleString("vi-VN")} đ
                  </p>
                </div>

                <div className="flex items-center">
                  <button
                    className="w-8 h-8 flex justify-center items-center rounded-lg bg-gray-200 hover:bg-gray-300 mr-2"
                    onClick={() => onChangeQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="w-8 h-8 flex justify-center items-center rounded-lg bg-gray-200 hover:bg-gray-300 ml-2"
                    onClick={() => onChangeQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex items-center justify-between">
          <div>
            <span className="text-gray-500">Tạm tính: </span>
            <span className="font-semibold">
              {totalPrice.toLocaleString("vi-VN")} VND
            </span>
          </div>
          <div className="flex gap-3">
            <button
              className="cursor-pointer bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
              onClick={() => {
                onCheckout();
                onCloseCart();
              }}
            >
              Thanh toán
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupCart;