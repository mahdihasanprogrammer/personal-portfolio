"use client";

import Reveal from "@/components/animation/Reveal";
import ProjectCard from "@/components/shared/ProjectCard";
import { projects } from "@/data";


const Projects = () => {

  return (

    <section
      id="projects"
      className="section-padding relative overflow-hidden"
    >


      {/* BLUR */}

      <div className="blur-circle w-72 h-72 bg-blue-500/10 top-0 left-0"></div>



      <Reveal>


        {/* HEADER */}

        <div className="mb-20 max-w-3xl">


          <p className="text-blue-400 uppercase tracking-[5px] text-sm mb-4">
            Projects
          </p>



          <h2 className="text-4xl font-bold leading-tight">

            Featured

            <span className="gradient-text">
              {" "}Projects
            </span>

          </h2>


        </div>




        {/* PROJECT GRID */}


        <div className="
        grid
        md:grid-cols-2
        xl:grid-cols-3
        gap-8
        ">


          {
            projects.map((project)=>(

              <ProjectCard

                key={project.id}

                project={project}

              />

            ))
          }


        </div>


      </Reveal>


    </section>

  );

};


export default Projects;