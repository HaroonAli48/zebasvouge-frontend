import React from "react";

const Button = ({ text, loader }) => {
  return (
    <button
      type="submit"
      className="relative w-full px-6 py-3 cursor-pointer mt-4
             text-white font-semibold tracking-wide uppercase
             bg-gradient-to-r from-black via-gray-900 to-black
             rounded-xl shadow-lg overflow-hidden
             border border-gray-700
             hover:shadow-xl hover:scale-[1.02]
             active:scale-95
             transition duration-300 ease-in-out
             focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
    >
      <span
        className="absolute inset-0 w-[150%] h-full 
                   bg-gradient-to-tr from-transparent via-white/20 to-transparent 
                   -translate-x-full rotate-12
                   group-hover:translate-x-full
                   transition-transform duration-1000 ease-in-out"
      ></span>
      {loader ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          Loading...
        </span>
      ) : (
        text
      )}
    </button>
  );
};

export default Button;
