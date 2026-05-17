"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { FaGithub } from "react-icons/fa";
import Reveal from "../animation/Reveal";
import { projects } from "@/data";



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
                </div>

                {/* LIVE BUTTON */}

                <Link
                  href={'/projects'}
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

                  View Details

                </Link>

              </div>

            </motion.div>

          ))}

        </div>

      </Reveal>

    </section>
  );
};

export default Projects;