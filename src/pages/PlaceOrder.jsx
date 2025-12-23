"use client";

import { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import Button from "../components/Button";

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    country: "Pakistan",
    address: "",
    phone: "",
    discountCode: "",
    emailOffers: true,
  });

  const [loading, setLoading] = useState(false);
  const [cartData, setCartData] = useState([]);
  const {
    getCartAmount,
    cartItems,
    products,
    updateQuantity,
    setCartItems,
    clearCart,
    backendUrl,
    navigate,
  } = useContext(ShopContext);

  const [errors, setErrors] = useState({});

  const subtotal = getCartAmount();
  const shipping = 0;
  const total = subtotal + shipping;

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

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const newErrors = {};
    const address = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      address: formData.address,
      phone: formData.phone,
    };

    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const orderData = [];

    for (let cartItem of cartData) {
      const productInfo = products.find(
        (product) => product._id === cartItem._id
      );

      if (productInfo) {
        const itemInfo = structuredClone(productInfo);
        itemInfo.qty = cartItem.quantity;
        itemInfo.size = cartItem.size;
        itemInfo.colour = cartItem.colour;
        orderData.push(itemInfo);
      }
    }

    try {
      const response = await axios.post(
        backendUrl + "/api/order/place",
        {
          items: orderData,
          amount: total,
          address: address,
        },
        {
          headers: { token: localStorage.getItem("token") || "" },
        }
      );

      if (response.data.success) {
        toast.success("Order placed successfully!");
        setCartItems({});
        setFormData({ firstName: "", lastName: "", address: "", phone: "" });
        clearCart();
        navigate("/orders");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-xl font-medium">Delivery</h2>{" "}
              <div className="flex items-center justify-between">
                <button className="text-blue-600 hover:text-blue-700 text-sm underline">
                  Log in
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-full"
                      placeholder="First name"
                      required
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-sm">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-full"
                      placeholder="Last name"
                      required
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-full"
                  placeholder="Full Address"
                  required
                />
                {errors.address && (
                  <p className="text-red-500 text-sm">{errors.address}</p>
                )}

                <input
                  type="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Phone Number"
                  required
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm">{errors.phone}</p>
                )}

                <Button text={"Place Order"} loader={loading} type="submit" />
              </form>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="bg-gray-100 p-6 rounded-lg">
              <h2 className="text-xl font-medium mb-6">Order Summary</h2>
              <div className="space-y-6">
                {cartData.map((item) => {
                  const product = products.find((p) => p._id === item._id);
                  return (
                    <div
                      key={item._id + item.size + item.colour}
                      className="flex items-start space-x-4"
                    >
                      <div className="relative">
                        <img
                          src={product?.image || "/placeholder.png"}
                          alt={product?.name || "Product"}
                          className="w-16 h-20 object-cover rounded-md"
                        />
                        <div className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {item.quantity}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{product?.name}</h3>
                        <p className="text-sm text-gray-500">
                          {item.colour}, Size {item.size}
                        </p>
                        <div className="flex items-center mt-2 space-x-2">
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.size,
                                item.colour,
                                item.quantity - 1
                              )
                            }
                            className="px-2 py-1 bg-gray-300 rounded cursor-pointer"
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.size,
                                item.colour,
                                item.quantity + 1
                              )
                            }
                            className="px-2 py-1 bg-gray-300 rounded cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          Rs {(product?.price || 0).toLocaleString()}.00
                        </p>
                      </div>
                    </div>
                  );
                })}

                <div className="space-y-3 pt-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs {subtotal.toLocaleString()}.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-1">
                      <span>Shipping</span>
                      <svg
                        className="w-4 h-4 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M9,12l2,2 4-4" />
                      </svg>
                    </div>
                    <span className="font-medium">FREE</span>
                  </div>

                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-semibold">Total</span>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">PKR</div>
                        <div className="font-semibold">
                          Rs {total.toLocaleString()}.00
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
