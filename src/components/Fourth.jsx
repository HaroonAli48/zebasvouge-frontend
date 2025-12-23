import React from "react";
import Title from "./Title";
import ProductItem from "./ProductItem";
import { assets } from "../assets/assets";

const Fourth = () => {
  return (
    <div>
      <div className="my-20 ">
        <Title text1={"MONO"} text2={"CHROME"} view={true} />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-5 px-[20px] sm:px-[40px]">
          <ProductItem
            id="p001"
            name="FERN"
            price={2999}
            stock={true}
            image={assets.p1}
            isOnSale={true}
          />
          <ProductItem
            id="p001"
            name="FERN"
            price={2999}
            stock={true}
            image={assets.p2}
          />
          <ProductItem
            id="p001"
            name="FERN"
            price={2999}
            stock={true}
            image={assets.p3}
          />
          <ProductItem
            id="p001"
            name="FERN"
            price={2999}
            stock={true}
            image={assets.p4}
          />
          <ProductItem
            id="p001"
            name="FERN"
            price={2999}
            stock={true}
            image={assets.p5}
          />
        </div>
      </div>
    </div>
  );
};

export default Fourth;
