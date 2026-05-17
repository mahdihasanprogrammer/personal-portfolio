"use client";

import { motion } from "framer-motion";
import Reveal from "../animation/Reveal";


const About = () => {

  return (

    <section
      id="about"
      className="
      section-padding
      relative
      "
    >

      {/* BACKGROUND BLUR */}

      <div className="
      blur-circle
      w-64
      h-64
      bg-purple-500/10
      top-0
      right-0
      "></div>

      <Reveal>

        <div className="
        glass
        rounded-[40px]
        p-8
        md:p-14
        border
        border-white/10
        relative
        overflow-hidden
        ">

          {/* TOP LABEL */}

          <motion.p

            initial={{
              opacity:0,
              x:-50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:0.6
            }}

            className="
            text-blue-400
            mb-4
            uppercase
            tracking-[5px]
            text-sm
            "
          >
            About Me
          </motion.p>

          {/* TITLE */}

          <motion.h2

            initial={{
              opacity:0,
              y:50
            }}

            whileInView={{
              opacity:1,
              y:0
            }}

            transition={{
              duration:0.8
            }}

            className="
            text-4xl
            font-bold
            leading-tight
            "
          >

            Passionate About
            <span className="gradient-text">
              {" "}Building
            </span>

            <br />

            Modern Web Experiences

          </motion.h2>

          {/* CONTENT */}

          <div className="
          grid
          md:grid-cols-2
          gap-10
          mt-12
          ">

            {/* LEFT */}

            <motion.div

              initial={{
                opacity:0,
                x:-80
              }}

              whileInView={{
                opacity:1,
                x:0
              }}

              transition={{
                duration:0.8
              }}
            >

              <p className="
              text-gray-300
              leading-9
              ">

                My programming journey started from
                curiosity about how websites work and
                how modern applications are built.

                Over time, I learned JavaScript,
                React, Next.js, MongoDB and backend
                development to build complete full
                stack applications.

                I enjoy creating premium user
                experiences, smooth animations and
                scalable web applications.

              </p>

            </motion.div>

            {/* RIGHT */}

            <motion.div

              initial={{
                opacity:0,
                x:80
              }}

              whileInView={{
                opacity:1,
                x:0
              }}

              transition={{
                duration:0.8
              }}

              className="
              space-y-6
              "
            >

              {/* CARD 1 */}

              <div className="
              glass
              rounded-3xl
              p-6
              border
              border-white/10
              ">

                <h3 className="
                text-xl
                font-semibold
                mb-3
                gradient-text
                ">
                  What I Enjoy
                </h3>

                <p className="
                text-gray-300
                leading-8
                ">
                  I enjoy building modern UI,
                  authentication systems,
                  dashboards and animated
                  web experiences.
                </p>

              </div>

              {/* CARD 2 */}

              <div className="
              glass
              rounded-3xl
              p-6
              border
              border-white/10
              ">

                <h3 className="
                text-xl
                font-semibold
                mb-3
                gradient-text
                ">
                  Beyond Coding
                </h3>

                <p className="
                text-gray-300
                leading-8
                ">
                  Outside programming,
                  I enjoy Arabic calligraphy,
                  creative design and learning
                  modern technologies.
                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </Reveal>

    </section>
  );
};

export default About;