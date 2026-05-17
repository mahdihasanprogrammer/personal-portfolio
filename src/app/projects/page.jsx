"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { FaGithub } from "react-icons/fa";
import { projects } from "@/data";
import Reveal from "@/components/animation/Reveal";



const Projects = () => {

  return (

    <section
      id="projects"
      className="
      section-padding
      relative
      overflow-hidden
      "
    >

      {/* BLUR */}

      <div className="
      blur-circle
      w-72
      h-72
      bg-blue-500/10
      top-0
      left-0
      "></div>

      <Reveal>

        {/* TOP */}

        <div className="
        mb-20
        max-w-3xl
        ">

          <p className="
          text-blue-400
          uppercase
          tracking-[5px]
          text-sm
          mb-4
          ">
            Projects
          </p>

          <h2 className="
          text-4xl
          font-bold
          leading-tight
          ">

            Featured
            <span className="gradient-text">
              {" "}Projects
            </span>

          </h2>

        </div>

        {/* GRID */}

        <div className="
        grid
        md:grid-cols-2
        xl:grid-cols-3
        gap-8
        ">

          {projects.map((project, index) => (

            <motion.div

              key={index}

              initial={{
                opacity:0,
                y:80
              }}

              whileInView={{
                opacity:1,
                y:0
              }}

              transition={{
                duration:0.8
              }}

              viewport={{
                once:true
              }}

              className="
              glass
              rounded-[35px]
              overflow-hidden

              border
              border-white/10

              hover:-translate-y-2
              hover:border-blue-500/20

              transition-all
              duration-500

              group

              flex
              flex-col
              "
            >

              {/* IMAGE */}

              <div className="
              relative
              h-58
              overflow-hidden
              ">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="
                  object-cover

                  group-hover:scale-110
                  transition-transform
                  duration-700
                  "
                />

                {/* OVERLAY */}

                <div className="
                absolute
                inset-0

                bg-linear-to-t
                from-black/80
                via-black/20
                to-transparent
                "></div>

              </div>

              {/* CONTENT */}

              <div className="
              p-6

              flex
              flex-col
              flex-1
              ">

                {/* TOP */}

                <div className="
                flex
                items-start
                justify-between
                gap-4
                mb-4
                ">

                  {/* TITLE */}

                  <h3 className="
                  text-2xl
                  font-bold
                  ">
                    {project.title}
                  </h3>

                  {/* GITHUB */}

                  <Link
                    href={project.github}
                    target="_blank"

                    className="
                    text-2xl
                    text-gray-400

                    hover:text-white
                    hover:scale-110

                    transition-all
                    duration-300
                    "
                  >

                    <FaGithub />

                  </Link>

                </div>

                {/* DESCRIPTION */}

                <p className="
                text-gray-400
                leading-7
                mb-6

                flex-1
                ">
                  {project.shortDescription}
                </p>

                {/* TECH */}

                <div className="
                flex
                flex-wrap
                gap-3
                mb-6
                ">

                  {project.tech.map((tech, i) => (

                    <span
                      key={i}

                      className="
                      px-3
                      py-1.5

                      rounded-full

                      text-xs

                      bg-white/5
                      border
                      border-white/10
                      "
                    >

                      {tech}

                    </span>

                  ))}

                </div>

                {/* LIVE BUTTON */}

                <Link
                  href={project.live}
                  target="_blank"

                  className="
                  inline-flex
                  items-center
                  justify-center

                  w-full

                  py-2

                  rounded-2xl

                  btn-gradient

                  font-medium

                  hover:scale-[1.02]

                  transition-all
                  duration-300
                  "
                >

                  Live Demo

                </Link>

              </div>

            </motion.div>

          ))}

        </div>

      </Reveal>

    </section>
  )
};

export default Projects;