import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import Carttotal from "../components/Carttotal";
import { toast } from "react-toastify";

const Cart = () => {
  const {
    products,
    currency,
    getCartAmount,
    cartItems,
    updateQuantity,
    setCartItems,
    navigate,
  } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);
  const [stock, setStock] = useState(true);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];

      for (const itemId in cartItems) {
        for (const key in cartItems[itemId]) {
          const parts = key.split("-");
          const size = parts[0];
          const colour = parts[1] || "N/A";

          tempData.push({
            _id: itemId,
            size,
            colour,
            quantity: cartItems[itemId][key],
          });
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  const proceed = () => {
    if (getCartAmount() !== 0) {
      if (stock === false) {
        toast.error("Out of stock!");
      } else {
        navigate("place-order");
      }
    } else {
      toast.error("Cart is empty!");
    }
  };

  useEffect(() => {
    let outOfStock = cartData.some((item) => {
      const productData = products.find((product) => product._id === item._id);
      return productData && !productData.stock;
    });
    setStock(!outOfStock);
  }, [cartData, products]);

  const handleQuantityChange = (itemId, size, colour, newQuantity) => {
    const key = `${size}-${colour}`;
    if (newQuantity === "") return;

    if (newQuantity > 0) {
      updateQuantity(itemId, key, newQuantity);
    } else {
      removeFromCart(itemId, size, colour);
    }
  };

  const removeFromCart = (itemId, size, colour) => {
    const key = `${size}-${colour}`;
    const updatedCart = { ...cartItems };

    if (updatedCart[itemId]) {
      delete updatedCart[itemId][key];
      if (Object.keys(updatedCart[itemId]).length === 0) {
        delete updatedCart[itemId];
      }
    }

    setCartItems(updatedCart);
    updateQuantity(itemId, `${size}-${colour}`, 0);
  };

  return (
    <div className="border-t border-gray-300 pt-14 px-4 sm:px-10 bg-gray-50 min-h-screen">
      {/* Page Title */}
      <div className="text-center text-3xl mb-12">
        <Title text1="YOUR" text2="CART" />
      </div>

      {/* Cart Items */}
      <div className="space-y-6">
        {cartData ? (
          cartData.map((item, index) => {
            const productData = products.find((p) => p._id === item._id);
            if (!productData) return null;

            return (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between border border-gray-100 rounded-2xl p-5 shadow-sm bg-white hover:shadow-md transition-shadow"
              >
                {/* Product Info */}
                <div className="flex items-start gap-4 sm:gap-6">
                  <img
                    src={productData.image[0]}
                    alt={productData.name}
                    className="w-24 h-24 object-cover rounded-lg border"
                  />

                  <div className="space-y-2 text-sm sm:text-base">
                    <p className="font-semibold text-gray-800">
                      {productData.name}
                    </p>

                    <div className="text-gray-700">
                      Price:{" "}
                      <span className="font-medium">
                        {currency}{" "}
                        {productData.discount <= 0
                          ? productData.price
                          : productData.discount}
                      </span>
                    </div>

                    <div className="text-gray-700">
                      Size: <span className="font-medium">{item.size}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-gray-700">Colour:</span>
                      <span
                        className="w-5 h-5 border rounded-full shadow-sm"
                        style={{ backgroundColor: item.colour }}
                      />
                    </div>

                    {!productData.stock && (
                      <p className="text-red-600 font-semibold text-sm">
                        Out of Stock
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 sm:mt-0">
                  <div className="flex items-center border border-gray-300 font-bold text-lg text-gray-600 rounded-md">
                    <button
                      onClick={() =>
                        handleQuantityChange(
                          item._id,
                          item.size,
                          item.colour,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                      className="px-3 py-1 text-lg cursor-pointer border-gray-300 font-bold border-r disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      -
                    </button>

                    <span className="w-12 text-center select-none">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        handleQuantityChange(
                          item._id,
                          item.size,
                          item.colour,
                          item.quantity + 1
                        )
                      }
                      className="px-3 py-1 text-lg font-bold cursor-pointer border-gray-300 border-l"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      removeFromCart(item._id, item.size, item.colour)
                    }
                    className="flex items-center gap-1 text-red-600 cursor-pointer hover:text-red-800 font-medium text-sm transition"
                    title="Remove item"
                  >
                    <img
                      src={assets.bin_icon}
                      alt="Delete"
                      className="w-5 h-5"
                    />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-xl text-center">Your cart is empty!</p>
        )}
      </div>

      {/* Cart Summary */}
      <div className="flex justify-end my-16">
        <div className="w-full sm:w-[450px] bg-white shadow-lg border-gray-100 rounded-2xl p-8 border">
          <Carttotal />

          <div className="mt-8">
            <button
              onClick={() => {
                proceed();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="w-full cursor-pointer bg-black hover:bg-gray-800 text-white font-semibold text-sm tracking-wide px-6 py-3 rounded-lg shadow-md transition"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
