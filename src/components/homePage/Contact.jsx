"use client";

import Reveal from "../animation/Reveal";

import { motion } from "framer-motion";
import Link from "next/link";

import {
  FaEnvelope,
  FaWhatsapp,
  FaPhoneAlt,
  FaLocationArrow,
} from "react-icons/fa";


const Contact = () => {

  return (

    <section
      id="contact"
      className=" section-padding relative overflow-hidden">

      {/* BLUR */}

      <div className=" blur-circle  w-75 h-75 bg-blue-500/10 
      top-0 right-0 "></div>

      <div className=" blur-circle  w-62.5 h-62.5
      bg-purple-500/10 bottom-0 left-0"></div>

      <Reveal>

        {/* TOP */}

        <div className="
        mb-15
        max-w-3xl
        ">

          <p className="
          text-blue-400
          uppercase
          tracking-[5px]
          text-sm
          mb-4
          ">
            Contact
          </p>

          <h2 className="text-4xl font-bold leading-tight">
            Lets Work
            <span className="gradient-text">
              {" "}Together
            </span>
          </h2>

        </div>

        {/* CONTENT */}
        <div className="
        grid lg:grid-cols-2 gap-10 items-start">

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

            viewport={{
              once:true
            }}

            className="
            glass
            rounded-[35px] p-5 md:p-8 border border-white/10" >
                
            {/* TEXT */}

            <h3 className="
            text-3xl  font-bold  mb-4  leading-snug">
              Have A Project Idea?
            </h3>

            <p className="
            text-gray-400  leading-8 mb-8 ">
              Im available for freelance projects,
              collaborations and full stack web
              development opportunities. Feel free
              to contact me anytime.
            </p>

            {/* CONTACT ITEMS */}

            <div className="
            space-y-6
            ">

              {/* EMAIL */}

              <div className="
              flex
              items-start
              gap-5
              ">

                <div className="
                w-14
                h-14

                rounded-2xl

                bg-blue-500/10

                flex
                items-center
                justify-center

                text-blue-400
                text-xl
                ">

                  <FaEnvelope />

                </div>

                <div>

                  <p className="
                  text-gray-400
                  mb-1
                  ">
                    Email
                  </p>

                  <a
                    href="mailto:mahdihasan.code@gmail.com" 
                    target="_blank"
                    className=" text-lg hover:text-blue-400 transition
                    break-all">
                    mahdihasan.code@gmail.com
                  </a>

                </div>

              </div>

              {/* PHONE */}

              <div className="
              flex
              items-start
              gap-5
              ">

                <div className="
                w-14 h-14 rounded-2xl bg-green-500/10 text-xl
                 flex items-center justify-center text-green-400">
                  <FaPhoneAlt />
                </div>

                <div>

                  <p className="
                  text-gray-400
                  mb-1
                  ">
                    Phone
                  </p>

                  <a
                    href="tel:01400596304"
                    target="_blank"
                    className="
                    text-lg
                    hover:text-green-400
                    transition
                    "
                  >

                    01400596304

                  </a>

                </div>

              </div>

              {/* WHATSAPP */}

              <div className="
              flex
              items-start
              gap-5
              ">

                <div className="
                w-14
                h-14

                rounded-2xl

                bg-emerald-500/10

                flex
                items-center
                justify-center

                text-emerald-400
                text-xl
                ">

                  <FaWhatsapp />

                </div>

                <div>

                  <p className="
                  text-gray-400
                  mb-1
                  ">
                    WhatsApp
                  </p>

                  <a
                    href="https://wa.me/8801400596304"
                    target="_blank"

                    className="
                    text-lg
                    hover:text-emerald-400
                    transition
                    "
                  >

                    Chat On WhatsApp

                  </a>

                </div>

              </div>

              {/* LOCATION */}

              <div className="
              flex
              items-start
              gap-5
              ">

                <div className="
                w-14
                h-14

                rounded-2xl

                bg-purple-500/10

                flex
                items-center
                justify-center

                text-purple-400
                text-xl
                ">

                  <FaLocationArrow />

                </div>

                <div>

                  <p className="
                  text-gray-400
                  mb-1
                  ">
                    Location
                  </p>

                  <p className="
                  text-lg
                  ">
                    Noakhali, Bangladesh
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.form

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

            viewport={{
              once:true
            }}

            className="
            glass
            rounded-[35px]

            p-6
            md:p-8

            border
            border-white/10
            "
          >

            {/* INPUTS */}

            <div className="
            space-y-6
            ">

              {/* NAME */}

              <div>

                <label className="
                block
                mb-3
                text-gray-300
                ">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"

                  className="
                  w-full

                  bg-white/5

                  border
                  border-white/10

                  rounded-2xl

                  px-5
                  py-3

                  outline-none

                  focus:border-blue-500

                  transition
                  "
                />

              </div>

              {/* EMAIL */}

              <div>

                <label className="
                block
                mb-3
                text-gray-300
                ">
                  Your Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"

                  className="
                  w-full

                  bg-white/5

                  border
                  border-white/10

                  rounded-2xl

                  px-5
                  py-3

                  outline-none

                  focus:border-blue-500

                  transition
                  "
                />

              </div>

              {/* MESSAGE */}

              <div>

                <label className="
                block
                mb-3
                text-gray-300
                ">
                  Message
                </label>

                <textarea
                  rows="4"
                  placeholder="Write your message..."

                  className="
                  w-full

                  bg-white/5

                  border
                  border-white/10

                  rounded-2xl

                  px-5
                  py-2

                  outline-none

                  resize-none

                  focus:border-blue-500

                  transition
                  "
                ></textarea>

              </div>

              {/* BUTTON */}

              <button
                type="submit"

                className="
                w-full

                py-3

                rounded-2xl

                btn-gradient

                font-medium

                hover:scale-[1.02]

                transition-all
                duration-300
                "
              >

                Send Message

              </button>

            </div>

          </motion.form>

        </div>

      </Reveal>

    </section>
  );
};

export default Contact;