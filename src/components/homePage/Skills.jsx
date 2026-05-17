"use client";

import Reveal from "../animation/Reveal";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const skillCategories = [

  {
    title: "Frontend",

    skills: [

      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "text-yellow-400",
        percentage: "90%",
      },

      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-400",
        percentage: "92%",
      },

      {
        name: "Next.js",
        icon: <SiNextdotjs />,
        color: "text-white",
        percentage: "88%",
      },

      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-400",
        percentage: "95%",
      },

    ],
  },

  {
    title: "Backend",

    skills: [

      {
        name: "Node.js",
        icon: <FaNodeJs />,
        color: "text-green-400",
        percentage: "85%",
      },

      {
        name: "Express.js",
        icon: <SiExpress />,
        color: "text-gray-300",
        percentage: "82%",
      },

      {
        name: "MongoDB",
        icon: <SiMongodb />,
        color: "text-green-500",
        percentage: "87%",
      },

      {
        name: "Better Auth",
        icon: <FaGitAlt />,
        color: "text-purple-400",
        percentage: "80%",
      },

    ],
  },

  {
    title: "Tools",

    skills: [

      {
        name: "Git",
        icon: <FaGitAlt />,
        color: "text-orange-500",
        percentage: "85%",
      },

      {
        name: "GitHub",
        icon: <FaGitAlt />,
        color: "text-white",
        percentage: "88%",
      },

    ],
  },

];

const Skills = () => {

  return (

    <section
      id="skills"
      className="
      section-padding
      relative
      overflow-hidden
      "
    >

      {/* BACKGROUND BLUR */}

      <div className="
      blur-circle
      w-72
      h-72
      bg-blue-500/10
      top-10
      left-0
      "></div>

      <div className="
      blur-circle
      w-72
      h-72
      bg-purple-500/10
      bottom-0
      right-0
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
            Skills
          </p>

          <h2 className="
          text-4xl
          font-bold
          leading-tight
          ">

            My Technical
            <span className="gradient-text">
              {" "}Skills
            </span>

          </h2>

        </div>

        {/* CATEGORY GRID */}

        <div className="
        grid
        lg:grid-cols-3
        gap-8
        ">

          {skillCategories.map((category, index) => (

            <div
              key={index}

              className="
              glass
              rounded-[35px]
              p-8

              border
              border-white/10

              hover:-translate-y-2
              hover:border-blue-500/20

              transition-all
              duration-500
              "
            >

              {/* CATEGORY TITLE */}

              <h3 className="
              text-3xl
              font-bold
              gradient-text
              mb-8
              ">
                {category.title}
              </h3>

              {/* SKILLS */}

              <div className="
              space-y-8
              ">

                {category.skills.map((skill, skillIndex) => (

                  <div key={skillIndex}>

                    {/* TOP */}

                    <div className="
                    flex
                    justify-between
                    items-center
                    mb-3
                    ">

                      <div className="
                      flex
                      items-center
                      gap-3
                      ">

                        <div className={`
                        text-2xl
                        ${skill.color}
                        `}>

                          {skill.icon}

                        </div>

                        <span className="
                        text-gray-200
                        font-medium
                        text-lg
                        ">
                          {skill.name}
                        </span>

                      </div>

                      <span className="
                      text-sm
                      text-gray-400
                      ">
                        {skill.percentage}
                      </span>

                    </div>

                    {/* PROGRESS BAR */}

                    <div className="
                    w-full
                    h-2
                    rounded-full
                    bg-white/5
                    overflow-hidden
                    ">

                      <div
                        style={{
                          width: skill.percentage,
                        }}

                        className="
                        h-full
                        rounded-full

                        bg-linear-to-r
                        from-blue-500
                        via-indigo-500
                        to-purple-500

                        shadow-[0_0_20px_rgba(59,130,246,0.5)]
                        "
                      ></div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </Reveal>

    </section>
  );
};

export default Skills;