import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router";
import { assets } from "../assets/assets";
import ProductDescription from "./Shiamnu";
import { toast } from "react-toastify";
import SizeChart from "./SizeChart";
import RelatedComponents from "../components/RelatedComponents";
import { ShopContext } from "../context/ShopContext";
const Product = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const currency = "Rs";
  const [products, setProducts] = useState([]);
  const [productData, setProductData] = useState({});
  const [image, setImage] = useState();
  const [size, setSize] = useState("");
  const [colours, setColours] = useState("");
  const [token, setToken] = useState();
  const [submitCart, setSubmitCart] = useState(false);
  const [toggle, setToggle] = useState("description");
  const [userName, setUserName] = useState("");
  const [review, setReview] = useState("");
  const [allReviews, setAllReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [reviewCount, setReviewCount] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const { addToCart, getUserCart, cartItems } = useContext(ShopContext);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedName = localStorage.getItem("userName");
    if (savedToken) setToken(savedToken);
    if (savedName) setUserName(savedName);
  }, []);
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };
  const fetchProductData = () => {
    const product = products.find((item) => item._id === productId);
    if (product) {
      setProductData(product);
      setImage(product.image?.[0]);
    }
  };
  const AddReview = async () => {
    if (!review.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post(
        `${backendUrl}/api/review/add`,
        {
          productId,
          review,
          userName,
        },
        {
          headers: {
            token,
          },
        }
      );
      if (res.data.success) {
        toast.success("Review added!");
        setReview("");
        fetchReviews();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  const buyNow = async (size) => {
    if (productData.subCategory !== "Accessories" && !size) {
      toast.error("Select any Size!");
      return;
    }
    if (size === "Custom") {
      const phoneNumber = "0";
      const message = `Hello, I want to customize the product: ${productData.name}`;
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        message
      )}`;
      window.open(whatsappURL, "_blank");
    }
    setSubmitCart(true);
    try {
      await addToCart(productData, size, colours);
      window.scrollTo({ behavior: "smooth", top: 0 });
      navigate("/place-order");
    } catch {
      toast.error("Something went wrong!");
    } finally {
      setSubmitCart(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  useEffect(() => {
    fetchProductData();
  }, [products, productId]);
  const tabs = [
    {
      key: "description",
      label: "Description",
      count: null,
    },
    {
      key: "reviews",
      label: "Reviews",
      count: productData.reviewCount || 0,
    },
    {
      key: "size",
      label: "Size Chart",
      count: null,
    },
  ];
  const discountedPrice =
    productData.discount > 0
      ? productData.price - (productData.price * productData.discount) / 100
      : productData.price;
  return (
    <div className="pt-10 sm:px-18 px-6">
      <div className="flex gap-12 flex-col sm:flex-row">
        <div className="flex flex-1 flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto sm:w-[18.7%]">
            {productData.image?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx}`}
                onClick={() => setImage(img)}
                className={`w-20 h-20 object-cover cursor-pointer border-2 rounded-md ${
                  img === image ? "border-orange-500" : "border-gray-300"
                }`}
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} className="w-full rounded-lg" alt="" />
          </div>
        </div>

        <div className="flex-1 max-w-full">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>

          {!productData.stock && (
            <p className="text-red-600 font-bold">Out of Stock!</p>
          )}

          {productData.discount > 0 ? (
            <>
              <p className="mt-5 text-2xl line-through text-gray-500">
                {currency} {productData.price}
              </p>
              <p className="mt-2 text-3xl text-red-600">
                {currency} {discountedPrice}
              </p>
            </>
          ) : (
            <p className="mt-5 text-3xl">
              {currency} {productData.price}
            </p>
          )}

          <p className="mt-2 font-bold text-xl">Description:</p>
          <ProductDescription description={productData.description} />

          {}
          {productData.subCategory !== "Accessories" && (
            <div className="flex flex-col gap-4 my-8">
              <p>Select Size</p>
              <div className="sm:flex grid grid-cols-3 gap-2">
                {productData.sizes?.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setSize(item)}
                    className={`border cursor-pointer rounded-full px-4 py-2 text-sm ${
                      item === size
                        ? "bg-orange-500 text-white border-orange-500"
                        : "bg-white text-gray-700 hover:bg-orange-100 border-gray-300"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {}
          <div className="flex flex-col gap-4 my-8">
            <p>Select Colour</p>
            <div className="flex gap-3 mt-4">
              {productData.colours?.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setColours(item)}
                  style={{
                    backgroundColor: item,
                  }}
                  className={`w-8 h-8 cursor-pointer rounded-full border-2 ${
                    item === colours
                      ? "ring-2 ring-orange-500 border-white"
                      : "border-gray-300"
                  }`}
                >
                  <span className="sr-only">{item}</span>
                </button>
              ))}
            </div>
          </div>

          {}
          <div className="flex gap-3 mt-4">
            <button
              onClick={() =>
                addToCart(productData, size, colours, productData.discount)
              }
              className="bg-black cursor-pointer text-white px-6 py-3 rounded-lg hover:bg-gray-600"
            >
              ADD TO CART
            </button>
            <button
              onClick={() =>
                productData.stock ? buyNow(size) : toast.error("Out of Stock!")
              }
              className="bg-orange-400 cursor-pointer text-white px-6 py-3 rounded-lg hover:bg-orange-500"
              disabled={submitCart}
            >
              {submitCart ? "Processing..." : "BUY NOW"}
            </button>
          </div>
          <hr className="mt-8 sm:w-4/5 border-gray-300 border-[1.2px]" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original product.</p>
            <p>Cash On Delivery Available</p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto">
        {}
        <div className="flex border-b border-neutral-200 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              variant="tab"
              onClick={() => setActiveTab(tab.key)}
              data-active={activeTab === tab.key}
              className={`flex m-4 cursor-pointer font-medium text-base ${
                activeTab === tab.key ? "text-black " : "text-gray-500"
              }`}
            >
              {tab.label}
              {tab.count !== null && (
                <span className="ml-1 text-sm opacity-60">({tab.count})</span>
              )}
            </button>
          ))}
        </div>

        {}
        <div className="mt-8 min-h-[400px]">
          {activeTab === "description" && (
            <div className="animate-in fade-in-0 duration-300">
              <ProductDescription description={productData.description} />
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="animate-in fade-in-0 duration-300"></div>
          )}

          {activeTab === "size" && (
            <div className="animate-in fade-in-0 duration-300">
              <SizeChart />
            </div>
          )}
        </div>
      </div>
      <RelatedComponents />
    </div>
  );
};
export default Product;
