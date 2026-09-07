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
  FaSun,
  FaMoon,
} from "react-icons/fa";
import { FcHome } from "react-icons/fc";
import Link from "next/link";
import { useTheme } from "@/components/theme/ThemeProvider";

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
  const { theme, toggleTheme, mounted } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getHref = (href) => {
    if (href === "/") return "/";
    if (href === "/projects") return "/projects";
    return pathname === "/" ? href : `/${href}`;
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-1 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[95%] md:w-[85%] lg:w-[75%] ${
        scrolled ? "scale-[0.98]" : "scale-100"
      }`}
    >
      <div className="glass nav-glow rounded-full px-5 md:px-8 py-2">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold gradient-text tracking-wide">
            MH
          </Link>

          {/* Desktop Links & Theme Toggle */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={getHref(link.href)}
                className="flex items-center gap-2 text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition duration-300 group font-medium"
              >
                <span className="group-hover:scale-125 transition duration-300">
                  {link.icon}
                </span>
                <span>{link.name}</span>
              </Link>
            ))}

            {/* Standalone Theme Toggle (No Container / No Background) */}
            {mounted && (
              <motion.button
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.85 }}
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-1 flex items-center justify-center cursor-pointer transition-transform duration-300 bg-transparent border-none outline-none"
              >
                {theme === "dark" ? (
                  <FaSun className="text-yellow-400 text-base hover:text-yellow-300 hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.7)] transition-all duration-300" />
                ) : (
                  <FaMoon className="text-slate-700 text-base hover:text-indigo-600 hover:drop-shadow-[0_0_10px_rgba(79,70,229,0.6)] transition-all duration-300" />
                )}
              </motion.button>
            )}
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-4 md:hidden">
            {mounted && (
              <motion.button
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.85 }}
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-1 flex items-center justify-center cursor-pointer transition-transform duration-300 bg-transparent border-none outline-none"
              >
                {theme === "dark" ? (
                  <FaSun className="text-yellow-400 text-lg hover:text-yellow-300 hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.7)] transition-all duration-300" />
                ) : (
                  <FaMoon className="text-slate-700 text-lg hover:text-indigo-600 hover:drop-shadow-[0_0_10px_rgba(79,70,229,0.6)] transition-all duration-300" />
                )}
              </motion.button>
            )}

            <button
              onClick={() => setOpen(!open)}
              className="text-xl text-slate-800 dark:text-white cursor-pointer"
            >
              {open ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-3 glass rounded-3xl overflow-hidden w-56 ml-auto"
          >
            <div className="flex flex-col p-2">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  href={getHref(link.href)}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-2xl text-slate-800 dark:text-gray-200 hover:bg-slate-200/60 dark:hover:bg-white/5 transition font-medium"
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