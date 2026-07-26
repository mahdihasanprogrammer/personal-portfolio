"use client";

import { motion } from "framer-motion";
import { FaCode, FaHeart, FaUserAstronaut } from "react-icons/fa";
import Reveal from "../animation/Reveal";

const About = () => {
  const cards = [
    {
      icon: <FaCode />,
      title: "The Work I Enjoy",
      text: "Building full-stack apps, clean UIs, authentication systems, dashboards, and AI-powered features that turn ideas into real value for users.",
      style: "hover:border-blue-400/50 hover:shadow-blue-500/20",
      iconStyle: "text-blue-500 dark:text-blue-400",
    },
    {
      icon: <FaHeart />,
      title: "Beyond Coding",
      text: "Outside programming, I enjoy studying Islamic fiqh, which has strengthened my discipline and analytical thinking, qualities that also shape how I approach coding problems.",
      style: "hover:border-purple-400/50 hover:shadow-purple-500/20",
      iconStyle: "text-purple-500 dark:text-purple-400",
    },
    {
      icon: <FaUserAstronaut />,
      title: "My Personality",
      text: "A passionate learner who enjoys solving problems and embracing challenges. I believe consistency, creativity, and lifelong learning make a great developer.",
      style: "hover:border-green-400/50 hover:shadow-green-500/20",
      iconStyle: "text-green-500 dark:text-green-400",
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="blur-circle w-72 h-72 bg-purple-500/20 top-10 right-0" />
      <div className="blur-circle w-60 h-60 bg-blue-500/10 bottom-0 left-0" />

      <Reveal>
        <div className="glass rounded-[45px] p-6 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 via-transparent to-purple-500/10" />

          <div className="relative z-10">
            {/* LABEL */}
            <motion.p
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-blue-500 dark:text-blue-400 mb-4 uppercase tracking-[5px] text-sm font-semibold"
            >
              About Me
            </motion.p>

            {/* TITLE */}
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl font-bold leading-tight text-slate-900 dark:text-white"
            >
              Passionate About
              <span className="gradient-text"> Building</span>
              <br />
              Modern Web Experiences
            </motion.h2>

            {/* CONTENT */}
            <div className="grid lg:grid-cols-2 gap-8 mt-12">
              {/* LEFT SIDE */}
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="glass rounded-3xl p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 dark:text-blue-400 text-xl">
                    <FaCode />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    My Programming Journey
                  </h3>
                </div>

                <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                  My journey started with curiosity about how websites work,
                  and grew into a passion for building full-stack applications.
                  <br />
                  <br />
                  I began with HTML, CSS, and JavaScript, then moved into React
                  and Next.js, and later expanded into backend development with
                  Express.js, MongoDB, TypeScript, and authentication systems.
                  <br />
                  <br />
                  Building real-world projects has sharpened my problem-solving
                  skills and taught me how to create scalable, user-friendly
                  web applications.
                </p>
              </motion.div>

              {/* RIGHT SIDE */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-5"
              >
                {cards.map((card, index) => (
                  <div
                    key={index}
                    className={`glass rounded-3xl p-6 transition-all duration-300 hover:shadow-xl ${card.style}`}
                  >
                    <div className="flex items-start gap-4">
                      {/* ICON */}
                      <div
                        className={`w-12 h-12 shrink-0 rounded-2xl bg-slate-200/60 dark:bg-white/5 flex items-center justify-center text-xl ${card.iconStyle}`}
                      >
                        {card.icon}
                      </div>

                      {/* TEXT */}
                      <div>
                        <h3 className="text-xl font-semibold mb-2 gradient-text">
                          {card.title}
                        </h3>
                        <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-sm md:text-base">
                          {card.text}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default About;