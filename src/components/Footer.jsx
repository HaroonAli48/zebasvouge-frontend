import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700">
      <div className="grid px-5 py-9 sm:p-9 sm:grid-cols-[2fr_1fr_1fr] sm:gap-6 gap-4">
        <div>
          <img
            src={assets.logo}
            className="mb-3 ml-10 w-12 scale-325  font-bold"
            alt=""
          />
          <p className="tracking-widest text-sm leading-6">
            <strong>Zebasvouge</strong> is a contemporary fashion brand offering
            stylish, high-quality apparel that blends modern trends with
            timeless elegance. Designed for confident self-expression.
          </p>
        </div>

        {/* Pages */}
        <div>
          <h1 className="text-2xl font-bold mb-8">Pages</h1>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/hotseller" className="hover:underline">
                Hotseller
              </Link>
            </li>
            <li>
              <Link to="/new" className="hover:underline">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link to="/collection" className="hover:underline">
                Collection
              </Link>
            </li>
            <li>
              <Link to="/trending" className="hover:underline">
                Trending
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                About
              </Link>
            </li>
          </ul>
        </div>

        {/* Connect & Socials */}
        <div>
          <h1 className="text-2xl font-bold mb-8">Connect</h1>
          <p className="text-sm leading-6 mb-4">
            Email: support@zebasvouge.com
            <br />
            Phone: +92-XXX-XXXXXXX
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <Facebook className="w-5 h-5 hover:text-black" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Instagram className="w-5 h-5 hover:text-black" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <Twitter className="w-5 h-5 hover:text-black" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t py-4 text-center text-sm text-gray-500 border-gray-200">
        © {new Date().getFullYear()} Zebasvouge. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
