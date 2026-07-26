"use client";

import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaFacebookF,
  FaArrowUp,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden pt-20 pb-10 px-5">
      {/* TOP BORDER */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-blue-500 to-transparent" />

      {/* BLUR */}
      <div className="blur-circle w-62.5 h-62.5 bg-blue-500/10 bottom-0 right-0" />

      {/* CONTAINER */}
      <div className="max-w-7xl mx-auto">
        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 glass rounded-[35px] p-8 md:p-12">
          {/* LEFT */}
          <div>
            <h2 className="text-3xl font-bold mb-5 text-slate-900 dark:text-white">
              Mahdi
              <span className="gradient-text"> Hasan</span>
            </h2>

            <p className="text-slate-600 dark:text-gray-400 leading-8 max-w-md">
              Passionate Full Stack Developer focused on building modern,
              responsive and user-friendly web applications with premium UI.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">
              <Link
                href="/#about"
                className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:translate-x-2 transition-all duration-300 font-medium"
              >
                About
              </Link>

              <Link
                href="/#skills"
                className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:translate-x-2 transition-all duration-300 font-medium"
              >
                Skills
              </Link>

              <Link
                href="/#education"
                className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:translate-x-2 transition-all duration-300 font-medium"
              >
                Education
              </Link>

              <Link
                href="/#projects"
                className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:translate-x-2 transition-all duration-300 font-medium"
              >
                Projects
              </Link>

              <Link
                href="/#contact"
                className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:translate-x-2 transition-all duration-300 font-medium"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
              Connect
            </h3>

            <div className="flex flex-wrap gap-5">
              {/* GITHUB */}
              <a
                href="https://github.com/mahdihasanprogrammer"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-2xl bg-slate-200/70 dark:bg-white/5 border border-slate-300/70 dark:border-white/10 flex items-center justify-center text-xl text-slate-800 dark:text-white hover:bg-blue-500 hover:text-white hover:-translate-y-2 transition-all duration-300"
              >
                <FaGithub />
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/mahdi-hasan-web"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-2xl bg-slate-200/70 dark:bg-white/5 border border-slate-300/70 dark:border-white/10 flex items-center justify-center text-xl text-slate-800 dark:text-white hover:bg-blue-500 hover:text-white hover:-translate-y-2 transition-all duration-300"
              >
                <FaLinkedin />
              </a>

              {/* FACEBOOK */}
              <a
                href="https://www.facebook.com/hasan.shardar.1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-2xl bg-slate-200/70 dark:bg-white/5 border border-slate-300/70 dark:border-white/10 flex items-center justify-center text-xl text-slate-800 dark:text-white hover:bg-blue-500 hover:text-white hover:-translate-y-2 transition-all duration-300"
              >
                <FaFacebookF />
              </a>

              {/* EMAIL */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mahdihasan.code@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Send Email"
                className="w-10 h-10 rounded-2xl bg-slate-200/70 dark:bg-white/5 border border-slate-300/70 dark:border-white/10 flex items-center justify-center text-xl text-slate-800 dark:text-white hover:bg-blue-500 hover:text-white hover:-translate-y-2 transition-all duration-300"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-slate-500 dark:text-gray-500 text-center font-medium">
            © 2026 Mahdi Hasan. All Rights Reserved.
          </p>

          {/* TOP BUTTON */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full btn-gradient flex items-center justify-center text-xl text-white hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;