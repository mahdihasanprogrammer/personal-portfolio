"use client";

import Reveal from "../animation/Reveal";

import { motion } from "framer-motion";

import {
  FaGraduationCap,
  FaBookOpen,
} from "react-icons/fa";



const educationData = [

  {
    title: "Takhassus Fil Fiqh (Ifta)",

    institute: "Jamia Rashidia, Feni",

    session: "2024 - 2025",

    description:
      "Advanced Islamic jurisprudence and research studies with strong analytical and communication skills.",

    icon: <FaGraduationCap />,

    color: "from-blue-500 to-indigo-500",
  },

  {
    title: "Dawra-e-Hadith (Equivalent to Master's Degree)",

    institute:
      "Darul Uloom Moinul Islam Hathazari, Chattogram",

    session: "2023 - 2024",

    description:
      "Completed advanced Islamic studies with focus on Hadith, research and public communication.",

    icon: <FaBookOpen />,

    color: "from-purple-500 to-pink-500",
  },

  {
    title: "Fazilat (Equivalent to Bachelor's Degree)",

    institute: "Jamia Rashidia, Feni",

    session: "2022 - 2023",

    description:
      "Developed academic discipline, leadership and problem-solving abilities.",

    icon: <FaGraduationCap />,

    color: "from-cyan-500 to-blue-500",
  },

];


const Education = () => {

  return (

    <section
      id="education"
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
      right-0
      "></div>

      <div className="
      blur-circle
      w-64
      h-64
      bg-purple-500/10
      bottom-0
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
            Education
          </p>

          <h2 className="
          text-4xl
          font-bold
          leading-tight
          ">

            My Educational
            <span className="linear-text">
              {" "}Journey
            </span>

          </h2>

        </div>

        {/* TIMELINE */}

      <div className="
relative
max-w-6xl
mx-auto
">

  {/* LINE */}

  <div className="
  hidden
  md:block

  absolute
  left-1/2
  top-0
  bottom-0

  w-0.5

  bg-linear-to-b
  from-blue-500
  via-indigo-500
  to-purple-500
  "></div>

  {/* MOBILE LINE */}

  <div className="
  md:hidden

  absolute
  left-5
  top-0
  bottom-0

  w-0.5

  bg-linear-to-b
  from-blue-500
  via-indigo-500
  to-purple-500
  "></div>

  {/* ITEMS */}

  <div className="space-y-8 md:space-y-6">

    {educationData.map((item, index) => (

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

        className={`
        relative
        flex

        ${
          index % 2 === 0
            ? "md:justify-start"
            : "md:justify-end"
        }
        `}
      >

        {/* ICON */}

        <div className="
        absolute

        left-0
        md:left-1/2

        top-10

        md:-translate-x-1/2

        w-8
        h-8

        rounded-full

        bg-linear-to-r
        from-blue-500
        to-purple-500

        flex
        items-center
        justify-center

        text-white
        text-lg

        shadow-[0_0_25px_rgba(59,130,246,0.5)]

        z-10
        ">

          {item.icon}

        </div>

        {/* CARD */}

        <div className="
        w-full
        md:w-[45%]

        ml-20
        md:ml-0
        ">

          <div className="
          glass
          rounded-[30px]
          p-6
          md:p-8

          border
          border-white/10

          hover:-translate-y-2
          hover:border-blue-500/20

          transition-all
          duration-500

          relative
          overflow-hidden
          ">

            {/* GLOW */}

            <div className="
            absolute
            -right-10
            -bottom-10

            w-40
            h-40

            rounded-full

            bg-blue-500/10
            blur-3xl
            "></div>

            {/* SESSION */}

            <div className={`
            inline-block

            px-4
            py-2

            rounded-full

            bg-linear-to-r
            ${item.color}

            text-sm
            mb-5

            relative
            z-10
            `}>

              {item.session}

            </div>

            {/* TITLE */}

            <h3 className="
            text-xl
            md:text-2xl
            font-bold

            leading-snug
            mb-4

            relative
            z-10
            ">

              {item.title}

            </h3>

            {/* INSTITUTE */}

            <p className="
            text-blue-400
            text-base
            md:text-lg

            mb-4

            relative
            z-10
            ">

              {item.institute}

            </p>

            {/* DESCRIPTION */}

            <p className="
            text-gray-400

            leading-7
            md:leading-8

            text-sm
            md:text-base

            relative
            z-10
            ">

              {item.description}

            </p>

          </div>

        </div>

      </motion.div>

    ))}

  </div>

</div>

   

      </Reveal>

    </section>
  );
};

export default Education;