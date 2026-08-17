import React from "react";
import { Carousel } from "react-responsive-carousel";
import { assets } from "../assets/assets";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { motion } from "framer-motion";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

const Hero = () => {
  const [pic1, setPic1] = useState("");
  const [pic2, setPic2] = useState("");
  const [pic3, setPic3] = useState("");

  const { backendUrl } = useContext(ShopContext);

 const [images, setImages] = useState([]);

 const getImages = async () => {
   try {
     const response = await axios.get(backendUrl + "/api/images/latest");

     if (response.data.success) {
       const { pic1, pic2, pic3 } = response.data.data;

       setImages([pic1, pic2, pic3].filter(Boolean));
     }
   } catch (err) {
     console.log(err);
   }
 };
 useEffect(() => {
   getImages();
 }, []);
 return (
   <motion.div
     className="flex justify-center items-center bg-white"
     initial={{ opacity: 0, y: 50 }}
     animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 1, ease: "easeOut" }}
   >
     <motion.div
       className="w-full"
       initial={{ scale: 0.95, opacity: 0 }}
       animate={{ scale: 1, opacity: 1 }}
       transition={{ duration: 1.2, ease: "easeOut" }}
     >
       <Carousel
         autoPlay
         infiniteLoop
         interval={3000}
         showThumbs={false}
         showStatus={false}
         showArrows={false}
         stopOnHover={false}
         swipeScrollTolerance={50}
         preventMovementUntilSwipeScrollTolerance={true}
       >
         {images.map((image, index) => (
           <motion.div
             key={index}
             initial={{ opacity: 0, scale: 1.05 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{
               delay: index * 0.3,
               duration: 1,
               ease: "easeOut",
             }}
           >
             <img
               key={index}
               src={image}
               alt={`Hero ${index + 1}`}
               className="w-full h-[70vh] object-cover object-center shadow-lg"
             />
           </motion.div>
         ))}
       </Carousel>
     </motion.div>
   </motion.div>
 );
};

export default Hero;
