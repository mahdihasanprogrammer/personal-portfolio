"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  FaEye,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const categoryStyle = {
  "Full Stack": "bg-blue-500/15 text-blue-400 border border-blue-500/20",
  Frontend: "bg-purple-500/15 text-purple-400 border border-purple-500/20",
  Backend: "bg-green-500/15 text-green-400 border border-green-500/20",
};

const ProjectCard = ({ project }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.5 }}
      className="group glass rounded-xl overflow-hidden border border-white/10 hover:border-blue-500/30 hover:shadow-[0_25px_80px_rgba(59,130,246,.18)] transition-all duration-500 flex flex-col"
    >
      {/* IMAGE */}

      <div className="relative aspect-video overflow-hidden">

        <Image
          src={project.image[0]}
          alt={project.title}
          fill
          className="object-center  group-hover:scale-110 group-hover:brightness-110 transition-all duration-700"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"></div>

      </div>

      {/* CONTENT */}

      <div className="p-6 flex flex-col flex-1">

        <span className={`w-fit px-3 py-1 rounded-full text-xs font-semibold mb-4 ${categoryStyle[project.category]}`}>
          {project.category}
        </span>

        <h3 className="text-2xl font-bold tracking-tight leading-tight text-white">
          {project.title}
        </h3>

        <div className="flex items-center justify-between gap-4 mt-8">

          {/* LEFT */}

          <div className="flex items-center gap-3">

            <Link
              href={`/projects/${project.id}`}
              title="View Details"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-blue-500 hover:border-blue-500 hover:scale-110 transition-all duration-300 flex items-center justify-center"
            >
              <FaEye size={18} />
            </Link>

            <Link
              href={project.github}
              target="_blank"
              title="GitHub"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white hover:text-black hover:border-white hover:scale-110 transition-all duration-300 flex items-center justify-center"
            >
              <FaGithub size={19} />
            </Link>

          </div>

          {/* LIVE */}

          <Link
            href={project.live}
            target="_blank"
            className="flex items-center gap-2 px-6 h-10 rounded-xl btn-gradient font-medium hover:scale-105 transition-all duration-300"
          >
            Live Demo
            <FaExternalLinkAlt size={12} />
          </Link>

        </div>

      </div>

    </motion.article>
  );
};

export default ProjectCard;