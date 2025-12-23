import React from "react";
import { assets } from "../assets/assets";

const ProductItem = ({ name, price, oldPrice, stock, image, isOnSale }) => {
  return (
    <div className="max-w-54 rounded-lg sm:max-w-54 2xl:max-w-[20vw] bg-white border-gray-300 border hover:shadow-md cursor-pointer transition-all duration-300 overflow-hidden group">
      {/* Image Section */}
      <div className="relative">
        {isOnSale ? (
          <p className="absolute right-0 top-0 bg-[#c20000] text-white p-1 text-sm tracking-widest tenor-sans-regular">
            Sale
          </p>
        ) : null}
        {stock ? null : (
          <p className="absolute right-0 top-0 bg-white text-black p-1 text-sm tracking-widest tenor-sans-regular">
            Sold Out
          </p>
        )}
        <img
          src={image}
          alt={name}
          className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-[0.7rem] border-t border-gray-300 space-y-2">
        <h2 className="text-center tracking-[0.2em] text-[13px] text-gray-900 truncate">
          {name}
        </h2>

        <div className="flex items-center gap-2 text-center">
          {oldPrice && (
            <span className="text-center text-gray-400 w-20 line-through">
              Rs. {oldPrice}
            </span>
          )}
          <span className="text-sm text-center w-100 text-gray-800">
            Rs. {price}
          </span>
        </div>

        <p className="text-sm">
          {stock ? null : <span className="text-red-500">Out of stock</span>}
        </p>
      </div>
    </div>
  );
};

export default ProductItem;
