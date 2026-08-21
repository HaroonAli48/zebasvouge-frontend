import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { getCartCount, navigate, token, setCartItems, setToken } =
    useContext(ShopContext);
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setMobileOpen((prev) => !prev);
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";
  const [heading, setHeading] = useState([]);

  const navItems = [
    {
      label: "HOME",
      path: "/",
    },
    {
      label: "COLLECTION",
      path: "/collection",
    },
    ...heading.map((head) => ({
      label: head.toUpperCase(),
      path: `/category/${head.toLowerCase().replace(" ", "-")}`,
    })),
    {
      label: "SIZE CHART",
      path: "/size-chart",
    },
    {
      label: "CONTACT",
      path: "/contact",
    },
    {
      label: "ABOUT",
      path: "/about",
    },
  ];

  const logout = () => {
    setOpen(false);
    setMobileOpen(false);
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    setToken("");
    setCartItems({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const getHeadings = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/cat/getHeading");
      if (res.data.success) {
        setHeading(res.data.heading);
      } else {
        console.log(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getHeadings();
  }, []);

  // useEffect(() => {
  //   const handleClickOutside = (e) => {
  //     if (!e.target.closest(".profile-menu")) {
  //       setOpen(false);
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, []);

  return (
    <motion.div
      initial={{
        y: -80,
      }}
      animate={{
        y: showNavbar ? 0 : -80,
      }}
      transition={{
        duration: 0.4,
        ease: "easeInOut",
      }}
      className="w-full   fixed py-2 sm:py-4 max-h-36 top-0 left-0 right-0 z-50 bg-white shadow"
    >
      <div className="flex justify-between items-center px-5 sm:px-16 py-4">
        {}
        <motion.div
          initial={{
            opacity: 0,
            x: -30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            delay: 0.2,
          }}
          className="flex items-center w-[62px] sm:w-[80px]"
        >
          <img
            className="w-4 cursor-pointer  sm:w-5"
            src={assets.search_icon}
            alt="search"
          />
        </motion.div>

        {}
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.3,
          }}
        >
          <Link to="/">
            <div
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-semibold flex items-center justify-center"
            >
              <img
                src={assets.logo}
                alt="Logo"
                className="logo dark:hidden w-8 sm:w-12 transform scale-425 sm:scale-425 hover:scale-450 transition-transform duration-300"
                style={{ transformOrigin: "center center" }}
              />
            </div>
          </Link>
        </motion.div>

        {}
        <motion.div
          initial={{
            opacity: 0,
            x: 30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            delay: 0.4,
          }}
          className="lg:flex hidden items-center gap-6 relative"
        >
          {}
          <div className="relative">
            <img
              className="w-7 cursor-pointer rounded-full transition"
              src={assets.prouser}
              onClick={() => {
                if (token) {
                  setOpen((prev) => !prev);
                } else {
                  window.scrollTo({ behavior: "smooth", top: 0 });
                  navigate("/login");
                }
              }}
              alt="profile"
            />

            {}
            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 shadow-lg rounded-xl z-20">
                <ul className="flex flex-col py-2 text-sm text-gray-700">
                  <Link
                    onClick={() => {
                      window.scrollTo({ behavior: "smooth", top: 0 });
                      setOpen(false);
                    }}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-md"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => {
                      window.scrollTo({ behavior: "smooth", top: 0 });
                      setOpen(false);
                    }}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-md"
                  >
                    Orders
                  </Link>
                  <Link
                    to={"/login"}
                    onClick={logout}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-md text-red-500"
                  >
                    Logout
                  </Link>
                </ul>
              </div>
            )}
          </div>

          {}
          <Link to="/cart" className="relative">
            <img
              className="w-7 cursor-pointer"
              src={assets.procart}
              alt="cart"
              onClick={() => window.scrollTo({ behavior: "smooth", top: 0 })}
            />
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-semibold shadow">
                {getCartCount()}
              </span>
            )}
          </Link>
        </motion.div>

        <div className="sm:hidden md:flex lg:hidden flex gap-3 items-center">
          <img
            className="w-5 sm:w-7 cursor-pointer"
            src={assets.prouser}
            onClick={token ? "" : () => navigate("/login")}
            alt="profile"
          />
          <Link to="/cart" className="relative">
            <img
              className="w-7 sm:w-7 cursor-pointer"
              src={assets.procart}
              alt="cart"
            />
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center font-semibold">
                {getCartCount()}
              </span>
            )}
          </Link>

          <button className="z-599" onClick={toggleMenu}>
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <ul className="hidden lg:flex justify-center gap-10 text-[0.87rem] tracking-[0.2em] mt-2">
        {navItems.map((item, i) => (
          <motion.li
            key={item.path}
            className="relative group"
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.1 * i,
            }}
          >
            <NavLink
              to={item.path}
              end
              onClick={() => window.scrollTo({ behavior: "smooth", top: 0 })}
              className={({ isActive }) =>
                `block transition ${
                  isActive ? "text-black font-bold" : "text-gray-700"
                }`
              }
            >
              {item.label}
            </NavLink>
            <div className="h-[2px] bg-black transition-all duration-300 absolute left-0 -bottom-1 group-hover:w-full w-0" />
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="inset-0 bg-black/40 z-40 fixed"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
          >
            <motion.ul
              className="sm:hidden md:flex flex flex-col gap-4 px-6 py-6 w-[75%] h-screen bg-white z-50"
              initial={{
                x: "-100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "-100%",
              }}
              transition={{
                duration: 0.4,
              }}
            >
              {navItems.map((item, i) => (
                <motion.li
                  key={item.path}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: 0.1 * i,
                  }}
                >
                  <NavLink
                    to={item.path}
                    end
                    onClick={() => {
                      window.scrollTo({ behavior: "smooth", top: 0 });
                      setMobileOpen(false);
                    }}
                    className={({ isActive }) =>
                      `block py-1 ${
                        isActive ? "text-black font-semibold" : "text-gray-700"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
export default Navbar;
