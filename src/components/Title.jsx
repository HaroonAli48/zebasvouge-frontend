import React from "react";
import { Link } from "react-router-dom";

const Title = ({ text1, text2, view, link }) => {
  return (
    <div className="text-center mb-10 dark:text-gray-200">
      <p className="text-[10px] sm:text-2xl  text-gray-800 tracking-wide">
        <span className="tenor-sans-regular text-black decoration-cyan-400 underline-offset-4 text-[23.5px]">
          {text1} {text2}
        </span>
      </p>
      {view && (
        <Link
          onClick={() => window.scrollTo({ behavior: "smooth", top: 0 })}
          to={`/category/${link}`}
          className="inline-block border border-[#E5E5E8] text-[12px] text-gray-700 px-4 py-2 hover:bg-gray-100 transition tracking-[0.2em] mt-[14px]"
        >
          VIEW ALL
        </Link>
      )}
    </div>
  );
};

export default Title;
