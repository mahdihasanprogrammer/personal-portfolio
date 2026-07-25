"use client";

import { motion } from "framer-motion";

import Image from "next/image";

import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa";

import RoleText from "../animation/RoleText";
import { usePathname } from "next/navigation";

const Hero = () => {
  const pathname = usePathname();

  return (
    <motion.section
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
      min-h-screen
      pt-24
      flex
      items-center
      justify-between
      relative
      overflow-hidden
      px-5
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
      absolute
      w-96
      h-96
      bg-blue-500/20
      blur-3xl
      top-10
      left-10
      rounded-full
      "
      ></div>

      <div
        className="
      absolute
      w-80
      h-80
      bg-purple-500/20
      blur-3xl
      bottom-10
      right-10
      rounded-full
      "
      ></div>

      {/* MAIN WRAPPER */}
      <div
        className="
      flex
      flex-col
      md:flex-row
      justify-center
      w-full
      md:px-12
      lg:px-20
      gap-16
      items-center
      z-10
      "
      >
        {/* ================= LEFT SIDE ================= */}
        <div className="flex items-center gap-5 md:gap-10">
          {/* SOCIAL BOX */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="
            flex
            flex-col
            gap-4

            p-2

            glass
            border
            border-white/10

            rounded-2xl
            "
          >
            <a
              href="https://github.com/mahdihasanprogrammer"
              target="_blank"
              className="w-11 h-11 flex items-center justify-center rounded-xl hover:bg-white/10 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/mahdi-hasan-web"
              className="w-11 h-11 flex items-center justify-center rounded-xl hover:bg-white/10 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.facebook.com/hasan.shardar.1"
              className="w-11 h-11 flex items-center justify-center rounded-xl hover:bg-white/10 transition"
            >
              <FaFacebook />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mahdihasan.code@gmail.com"
              target="_blank"
              className="w-11 h-11 flex items-center justify-center rounded-xl hover:bg-white/10 transition"
            >
              <FaEnvelope />
            </a>
          </motion.div>

          {/* TEXT CONTENT */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-gray-400 text-xl"
            >
              Hi, I am
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-5"
            >
              Mahdi Hasan
            </motion.h1>

            {/* ROLE TEXT */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-8"
            >
              <RoleText />
            </motion.div>

            {/* BUTTONS (HERE IS BEST PLACE) */}
            <motion.div
              className="
              flex
              flex-col
              sm:flex-row
              gap-5
              mt-6
              "
            >
              {/* SHOW RESUME */}
              <a
                href="/resume"
                className="
                px-6
                py-3
                rounded-2xl
                glass
                border
                border-white/10
                hover:-translate-y-1
                transition
                text-center
                "
              >
                Show Resume
              </a>

              {/* DOWNLOAD RESUME */}
              <a
                href="/resume.pdf"
                download
                className="btn-gradient px-6 py-3 rounded-2xl"
              >
                Download Resume
              </a>
            </motion.div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex justify-center"
        >
          <div className="relative w-87.5 h-87.5 md:w-110 md:h-110">
            {/* GLOW */}
            <div
              className="
            absolute
            inset-0
            bg-linear-to-tr
            from-blue-500
            via-purple-500
            to-pink-500
            blur-3xl
            opacity-40
            rounded-3xl
            "
            ></div>

            {/* IMAGE BOX */}
            <div
              className="
            absolute
            inset-4
            p-4
            rounded-3xl
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            shadow-xl
            overflow-hidden
            "
            >
              <Image
                src="/profile.jpeg"
                alt="profile"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
