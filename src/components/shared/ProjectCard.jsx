"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass rounded-xl overflow-hidden border border-white/10 hover:border-blue-500/30 hover:-translate-y-2 transition-all duration-500 group flex flex-col"
    >

      {/* IMAGE */}

      <div className="relative h-56 overflow-hidden">

        <Image
          src={project.image[0]}
          alt={project.title}
          fill
          className="object-center group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent"></div>

        {/* CATEGORY */}

        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-600/90 backdrop-blur text-xs font-semibold text-white">

          {project.category}

        </span>

      </div>

      {/* CONTENT */}

      <div className="p-6 flex flex-col flex-1">

        <h3 className="text-2xl font-bold text-white mb-8">
          {project.title}
        </h3>

        {/* BUTTONS */}

        <div className="grid grid-cols-2 gap-3 mt-auto">

          <Link
            href={`/projects/${project.id}`}
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300"
          >
            View
            <FaArrowRight size={13} />
          </Link>

          <Link
            href={project.live}
            target="_blank"
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl btn-gradient"
          >
            Live Demo
            <FaExternalLinkAlt size={13} />
          </Link>

        </div>

      </div>

    </motion.div>
  );
};

export default ProjectCard;