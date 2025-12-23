import React, { useState, useEffect, useContext } from "react";
import Title from "./Title";
import ProductItem from "./ProductItem";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShopContext } from "../context/ShopContext";
import Loader from "./Loader";

const LatestArrivals = ({ heading }) => {
  const { products, loading } = useContext(ShopContext);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    if (!products || products.length === 0) return;
    const filter = products.filter((p) =>
      p.type.some((t) => t.toLowerCase() === heading.toLowerCase())
    );
    setFiltered(filter);
  }, [products, heading]);

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: 30,
      scale: 0.85,
      transition: { duration: 0.4, ease: "easeIn" },
    },
  };

  if (filtered.length === 0) return null;

  return loading ? (
    <Loader />
  ) : (
    <motion.div
      className="my-20"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
      exit={{ opacity: 0, y: -40, transition: { duration: 0.4 } }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Title
          text1={heading}
          text2="Collection"
          view={true}
          link={heading.toLowerCase().replace(" ", "-")}
        />
      </motion.div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 px-[20px] sm:px-[40px]">
        <AnimatePresence>
          {filtered.map((item, i) => (
            <motion.div
              key={item._id}
              variants={itemVariants}
              initial="hidden"
              whileInView="show"
              exit="exit"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                type: "spring",
                stiffness: 150,
              }}
            >
              <Link
                to={`/product/${item._id}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <ProductItem
                  name={item.name}
                  price={item.price}
                  image={item.image?.[0] || assets.hero_img}
                  stock={item.stock}
                />
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default LatestArrivals;
