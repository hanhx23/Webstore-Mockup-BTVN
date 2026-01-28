import React, { useState, useEffect } from "react";
import StorePage from "./StorePage";
import PhoneDetail from "./PhoneDetail";
import PopUpCart from "./PopUpCart";

const Parent = ({ setCartCount, setShowCartList }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ✅ Cart state with localStorage persistence
  const [cartList, setCartList] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save to localStorage + update cart count whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartList));
    const totalCount = cartList.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalCount);
  }, [cartList, setCartCount]);

  // Show detail modal
  const showDetail = (product) => setSelectedProduct(product);
  const closeDetail = () => setSelectedProduct(null);

  // Add product to cart
  const addToCart = (product) => {
    let newListCart = [...cartList];
    let found = false;

    for (let i = 0; i < newListCart.length; i++) {
      if (newListCart[i].id === product.id) {
        newListCart[i] = {
          ...newListCart[i],
          quantity: newListCart[i].quantity + 1,
        };
        found = true;
        break;
      }
    }

    if (!found) {
      newListCart.push({ ...product, quantity: 1 });
    }

    setCartList(newListCart);
  };

  // Open/close cart modal
  const handleShowCartList = () => setIsCartOpen(true);
  const handleCloseCart = () => setIsCartOpen(false);

  // Expose showCartList to Header
  useEffect(() => {
    if (setShowCartList) {
      setShowCartList(() => handleShowCartList);
    }
  }, [setShowCartList]);

  // Change quantity
  const handleChangeQuantity = (productId, delta) => {
    const newListCart = [];
    for (let i = 0; i < cartList.length; i++) {
      const item = cartList[i];
      if (item.id === productId) {
        const newQuantity = item.quantity + delta;
        if (newQuantity > 0) {
          newListCart.push({ ...item, quantity: newQuantity });
        }
      } else {
        newListCart.push(item);
      }
    }
    setCartList(newListCart);
  };

  // ✅ Checkout handler
  const handleCheckout = () => {
    setCartList([]);
    localStorage.removeItem("cart");
  };

  return (
    <div>
      <StorePage showDetail={showDetail} addToCart={addToCart} />

      {selectedProduct && (
        <PhoneDetail product={selectedProduct} onClose={closeDetail} />
      )}

      {isCartOpen && (
        <PopUpCart
          cartList={cartList}
          onCloseCart={handleCloseCart}
          onChangeQuantity={handleChangeQuantity}
          countItemCart={cartList.reduce((sum, item) => sum + item.quantity, 0)}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
};

export default Parent;