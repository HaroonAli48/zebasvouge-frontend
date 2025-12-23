import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import { motion, AnimatePresence } from "framer-motion";
const ProductCategory = () => {
  const { products } = useContext(ShopContext);
  const { categoryName } = useParams();
  const [filterProducts, setFilterProducts] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.95,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: 20,
      scale: 0.9,
      transition: {
        duration: 0.4,
        ease: "easeIn",
      },
    },
  };
  useEffect(() => {
    if (!products || products.length === 0) return;
    let filtered = products.filter((item) =>
      item.type?.some((t) => t.toLowerCase() === categoryName.toLowerCase())
    );
    switch (sortType) {
      case "low-high":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    setFilterProducts(filtered);
  }, [products, sortType, categoryName]);
  return (
    <div className="flex flex-col pt-12 border-t border-gray-200 px-4 sm:px-16 pb-12 lg:px-24">
      {}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10">
        <Title
          text1={categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}
          text2="Collection"
        />

        <select
          onChange={(e) => setSortType(e.target.value)}
          className="border border-gray-300 text-sm px-3 py-2 rounded-lg bg-white shadow-sm 
                 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400
                 transition-all cursor-pointer"
        >
          <option value="relevant">Sort By: Relevant</option>
          <option value="low-high">Sort By: Low to High</option>
          <option value="high-low">Sort By: High to Low</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filterProducts.length > 0 ? (
          filterProducts.map((item) => (
            <Link to={`/product/${item._id}`}>
              <ProductItem
                key={item._id}
                name={item.name}
                image={item.image}
                id={item._id}
                price={item.price}
                discount={item.discount}
                stock={item.stock}
              />
            </Link>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 text-lg py-10">
            No products available in this category.
          </p>
        )}
      </div>
    </div>
  );
};
export default ProductCategory;
