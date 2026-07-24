import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiStripe,
  SiJsonwebtokens,
} from "react-icons/si";


export const skillByCategories = [

  {
    title: "Frontend",

    skills: [

      {
        name: "Next.js",
        icon: <SiNextdotjs />,
        color: "text-white",
        percentage: "90%",
      },

      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-400",
        percentage: "92%",
      },

      {
        name: "TypeScript",
        icon: <SiTypescript />,
        color: "text-blue-500",
        percentage: "70%",
      },

      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "text-yellow-400",
        percentage: "85%",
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
        percentage: "85%",
      },

      {
        name: "MongoDB",
        icon: <SiMongodb />,
        color: "text-green-500",
        percentage: "88%",
      },

      {
        name: "JWT Authentication",
        icon: <SiJsonwebtokens />,
        color: "text-pink-400",
        percentage: "80%",
      },


      {
        name: "Better Auth",
        icon: <span className="text-sm font-bold">BA</span>,
        color: "text-purple-400",
        percentage: "85%",
      },

    ],

  },


  {
    title: "Tools & Integration",

    skills: [

      {
        name: "Git",
        icon: <FaGitAlt />,
        color: "text-orange-500",
        percentage: "88%",
      },


      {
        name: "GitHub",
        icon: <FaGithub />,
        color: "text-white",
        percentage: "90%",
      },


      {
        name: "Stripe Integration",
        icon: <SiStripe />,
        color: "text-indigo-400",
        percentage: "82%",
      },


    ],

  },

];