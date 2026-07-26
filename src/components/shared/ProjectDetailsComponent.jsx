"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaCode,
  FaBrain,
  FaChartBar,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiStripe,
  SiJsonwebtokens,
  SiReactrouter,
  SiGoogle,
} from "react-icons/si";

import { RiShieldKeyholeFill } from "react-icons/ri";

const techIcons = {
  "Next.js": <SiNextdotjs className="text-slate-900 dark:text-white" />,
  React: <SiReact className="text-cyan-500 dark:text-cyan-400" />,
  TypeScript: <SiTypescript className="text-blue-600 dark:text-blue-500" />,
  JavaScript: <SiJavascript className="text-yellow-500 dark:text-yellow-400" />,
  "Express.js": <SiExpress className="text-slate-700 dark:text-gray-300" />,
  MongoDB: <SiMongodb className="text-green-600 dark:text-green-500" />,
  "Tailwind CSS": <SiTailwindcss className="text-sky-500 dark:text-sky-400" />,
  Stripe: <SiStripe className="text-indigo-600 dark:text-indigo-400" />,
  "Better Auth": <RiShieldKeyholeFill className="text-purple-600 dark:text-purple-400" />,
  JWT: <SiJsonwebtokens className="text-pink-600 dark:text-pink-400" />,
  "Gemini AI": <SiGoogle className="text-blue-500 dark:text-blue-400" />,
  LangChain: <FaBrain className="text-emerald-600 dark:text-emerald-400" />,
  "React Router": <SiReactrouter className="text-red-500 dark:text-red-400" />,
  Recharts: <FaChartBar className="text-teal-600 dark:text-teal-400" />,
};

const frontendTech = ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "React Router", "Recharts"];
const backendTech = ["Express.js", "MongoDB", "Better Auth", "JWT"];

const ProjectDetailsComponent = ({ project }) => {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <section className="section-padding pt-36 relative overflow-hidden">
      <div className="blur-circle w-80 h-80 bg-blue-500/10 top-0 left-0" />
      <div className="blur-circle w-80 h-80 bg-purple-500/10 bottom-0 right-0" />

      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-[40px] p-6 lg:p-10"
        >
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={project.image[activeImage]}
              alt={project.title}
              width={1600}
              height={900}
              className="w-full h-65 md:h-130 rounded-3xl object-center border border-slate-300/60 dark:border-white/10"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* THUMBNAILS */}
          <div className="flex gap-4 mt-5 overflow-x-auto pb-2">
            {project.image.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className={`relative min-w-30 h-20 rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                  activeImage === index
                    ? "border-blue-500 scale-105"
                    : "border-slate-300/60 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/30"
                }`}
              >
                <Image
                  src={img}
                  alt=""
                  fill
                  className="object-center"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          {/* HERO */}
          <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap gap-3 mb-5">
                <span className="px-4 py-2 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 text-sm font-semibold">
                  {project.category}
                </span>

                <span className="px-4 py-2 rounded-full bg-slate-200/80 dark:bg-white/5 border border-slate-300/80 dark:border-white/10 text-slate-700 dark:text-gray-300 text-sm font-medium">
                  {project.year}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight text-slate-900 dark:text-white">
                {project.title}
              </h1>

              <p className="text-slate-600 dark:text-gray-400 text-lg leading-8 max-w-3xl mt-6">
                {project.shortDescription}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient px-7 py-4 rounded-2xl flex items-center gap-3 hover:scale-105 transition-all text-white font-medium"
              >
                <FaExternalLinkAlt />
                Live Demo
              </Link>

              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass px-7 py-4 rounded-2xl flex items-center gap-3 hover:border-blue-500/40 hover:-translate-y-1 transition-all text-slate-800 dark:text-white font-medium"
              >
                <FaGithub />
                GitHub
              </Link>
            </motion.div>
          </div>

          {/* TECH STACK */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">
              Tech Stack
            </h2>

            <div className="space-y-10">
              {/* FRONTEND */}
              <div>
                <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-[3px] mb-4">
                  Frontend
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {project.tech
                    .filter((item) => frontendTech.includes(item))
                    .map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08 }}
                        whileHover={{ y: -4 }}
                        className="glass rounded-2xl px-4 py-3 flex items-center gap-3 hover:border-blue-500/40 transition-all"
                      >
                        <span className="text-xl">
                          {techIcons[item] || (
                            <FaCode className="text-blue-500 dark:text-blue-400" />
                          )}
                        </span>
                        <span className="text-sm font-medium text-slate-800 dark:text-white">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                </div>
              </div>

              {/* BACKEND */}
              <div>
                <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 uppercase tracking-[3px] mb-4">
                  Backend
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {project.tech
                    .filter((item) => backendTech.includes(item))
                    .map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08 }}
                        whileHover={{ y: -4 }}
                        className="glass rounded-2xl px-4 py-3 flex items-center gap-3 hover:border-green-500/40 transition-all"
                      >
                        <span className="text-xl">
                          {techIcons[item] || (
                            <FaCode className="text-green-500 dark:text-green-400" />
                          )}
                        </span>
                        <span className="text-sm font-medium text-slate-800 dark:text-white">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                </div>
              </div>

              {/* TOOLS */}
              <div>
                <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-[3px] mb-4">
                  Tools & Services
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {project.tech
                    .filter(
                      (item) =>
                        !frontendTech.includes(item) &&
                        !backendTech.includes(item)
                    )
                    .map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08 }}
                        whileHover={{ y: -4 }}
                        className="glass rounded-2xl px-4 py-3 flex items-center gap-3 hover:border-purple-500/40 transition-all"
                      >
                        <span className="text-xl">
                          {techIcons[item] || (
                            <FaCode className="text-purple-500 dark:text-purple-400" />
                          )}
                        </span>
                        <span className="text-sm font-medium text-slate-800 dark:text-white">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* PROJECT OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">
              Project Overview
            </h2>

            <div className="glass rounded-3xl p-8">
              <p className="text-slate-700 dark:text-gray-300 leading-8">
                {project.description}
              </p>
            </div>
          </motion.div>

          {/* CHALLENGES & FUTURE */}
          <div className="grid lg:grid-cols-2 gap-10 mt-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">
                Challenges
              </h2>

              <div className="space-y-5">
                {project.challenges.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 6 }}
                    className="glass rounded-3xl p-6 flex gap-4 hover:border-blue-500/40 transition-all"
                  >
                    <FaCheckCircle className="text-blue-500 text-lg mt-1 shrink-0" />
                    <p className="text-slate-700 dark:text-gray-300 leading-7">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">
                Future Plans
              </h2>

              <div className="space-y-5">
                {project.futurePlans.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 6 }}
                    className="glass rounded-3xl p-6 flex gap-4 hover:border-green-500/40 transition-all"
                  >
                    <FaCheckCircle className="text-green-500 text-lg mt-1 shrink-0" />
                    <p className="text-slate-700 dark:text-gray-300 leading-7">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectDetailsComponent;