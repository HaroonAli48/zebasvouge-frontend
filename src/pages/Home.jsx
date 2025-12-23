import React, { useContext, useEffect, useState } from "react";
import Hero from "../components/Hero";
import LatestArrivals from "../components/LatestArrivals";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";

const Home = () => {
  const { backendUrl } = useContext(ShopContext);
  const [heading, setHeading] = useState([]);

  const getHeadings = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/cat/getHeading");
      if (res.data.success) {
        setHeading(res.data.heading);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getHeadings();
  }, []);

  return (
    <div>
      <Hero />
      {heading.map((h, i) => (
        <LatestArrivals key={i} heading={h} />
      ))}
    </div>
  );
};

export default Home;
