import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const Carttotal = () => {
  const { currency, getCartAmount, delivery_fee } = useContext(ShopContext);
  return (
    <div className="w-full">
      <div className="text-2xl">
        <Title text1={"CART"} text2={"TOTALS"} />
      </div>
      <div className="gap-2 text-sm mt-2 flex flex-col">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>
            {currency} {getCartAmount()}/-
          </p>
        </div>
        <hr className="border border-gray-300" />
        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p>
            {currency} {delivery_fee}/-
          </p>
        </div>
        <hr className="border border-gray-300" />
        <div className="flex justify-between">
          <b>Total</b>
          <b>
            {currency}{" "}
            {getCartAmount() === 0 ? "0" : getCartAmount() + delivery_fee}/-
          </b>
        </div>
      </div>
    </div>
  );
};

export default Carttotal;
