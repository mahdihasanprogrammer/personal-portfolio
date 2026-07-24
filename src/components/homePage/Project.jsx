"use client";

import Link from "next/link";
import Reveal from "../animation/Reveal";
import { projects } from "@/data";
import ProjectCard from "../shared/ProjectCard";

const Projects = () => {

  const featuredProjects = projects.slice(0, 6);

  return (

    <section id="projects" className="section-padding relative overflow-hidden">

      <div className="blur-circle w-72 h-72 bg-blue-500/10 top-0 left-0"></div>

      <Reveal>

        {/* TOP */}

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">

          <div>

            <p className="text-blue-400 uppercase tracking-[5px] text-sm mb-4">
              Projects
            </p>

            <h2 className="text-4xl font-bold leading-tight">
              Featured
              <span className="gradient-text"> Projects</span>
            </h2>

          </div>

          <Link
            href="/projects"
            className="text-blue-400 hover:text-white transition font-medium flex items-center gap-2"
          >
            View More Projects →
          </Link>

        </div>

        {/* GRID */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">

          {featuredProjects.map((project) => (

            <ProjectCard
              key={project.id}
              project={project}
            />

          ))}

        </div>

      </Reveal>

    </section>

  );
};

export default Projects;