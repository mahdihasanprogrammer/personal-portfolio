"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUserAlt,
  FaCode,
  FaFolderOpen,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { FcHome } from "react-icons/fc";
import Link from "next/link";

const navLinks = [
  {
    name: "Home",
    href: "/",
    icon: <FcHome />,
  },
  {
    name: "About",
    href: "#about",
    icon: <FaUserAlt className="text-pink-400" />,
  },
  {
    name: "Skills",
    href: "#skills",
    icon: <FaCode className="text-blue-400" />,
  },
  {
    name: "Projects",
    href: "/projects",
    icon: <FaFolderOpen className="text-purple-400" />,
  },
  {
    name: "Contact",
    href: "#contact",
    icon: <FaEnvelope className="text-green-400" />,
  },
];

const Navbar = () => {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Home Sections
  const getHref = (href) => {
    if (href === "/") return "/";

    if (href === "/projects") return "/projects";

    return pathname === "/" ? href : `/${href}`;
  };

  return (
    <motion.nav
      initial={{
        y: -100,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.8,
      }}
      className={`
        fixed
        top-1
        left-1/2
        -translate-x-1/2
        z-50
        transition-all
        duration-300
        w-[95%]
        md:w-[85%]
        lg:w-[75%]
        ${
          scrolled
            ? "scale-[0.98]"
            : "scale-100"
        }
      `}
    >
      {/* Navbar */}

      <div
        className="
        glass
        nav-glow
        rounded-full
        px-5
        md:px-8
        py-2
        border
        border-white/10
      "
      >
        <div className="flex justify-between items-center">
          {/* Logo */}

          <Link
            href="/"
            className="
            text-2xl
            font-bold
            gradient-text
            tracking-wide
          "
          >
            MH
          </Link>

          {/* Desktop */}

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={getHref(link.href)}
                className="
                  flex
                  items-center
                  gap-2
                  text-gray-300
                  hover:text-white
                  transition
                  duration-300
                  group
                "
              >
                <span className="group-hover:scale-125 transition duration-300">
                  {link.icon}
                </span>

                <span>{link.name}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setOpen(!open)}
            className="
            md:hidden
            text-xl
            text-white
          "
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              md:hidden
              mt-3
              glass
              rounded-3xl
              border
              border-white/10
              overflow-hidden
              w-56
            "
          >
            <div className="flex flex-col p-2">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  href={getHref(link.href)}
                  onClick={() => setOpen(false)}
                  className="
                    flex
                    items-center
                    gap-3
                    p-3
                    rounded-2xl
                    hover:bg-white/5
                    transition
                  "
                >
                  {link.icon}

                  <span>{link.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;