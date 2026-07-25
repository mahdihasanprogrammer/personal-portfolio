"use client";

import Link from "next/link";

import {
  FaGithub,
  FaLinkedin,
  FaFacebookF,
  FaArrowUp,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {

  const scrollToTop = () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  return (

    <footer className="relative  overflow-hidden pt-20 pb-10 px-5">

      {/* TOP BORDER */}

      <div 
      className="absolute top-0 left-0 w-full h-0.5
      bg-linear-to-r from-transparent via-blue-500
       to-transparent"></div>

      {/* BLUR */}

      <div className="
      blur-circle w-62.5 h-62.5 bg-blue-500/10
      bottom-0 right-0"></div>

      {/* CONTAINER */}

      <div className="
      max-w-7xl
      mx-auto
      ">

        {/* GRID */}

        <div className="
        grid
        md:grid-cols-2
        lg:grid-cols-3

        gap-12

        glass
        rounded-[35px]

        border
        border-white/10

        p-8
        md:p-12
        ">

          {/* LEFT */}

          <div>

            <h2 className="
            text-3xl
            font-bold
            mb-5
            ">

              Mahdi
              <span className="gradient-text">
                {" "}Hasan
              </span>

            </h2>

            <p className="
            text-gray-400
            leading-8
            max-w-md
            ">

              Passionate Full Stack Developer
              focused on building modern,
              responsive and user-friendly
              web applications with premium UI.

            </p>

          </div>

          {/* QUICK LINKS */}

          <div>

            <h3 className="
            text-2xl
            font-semibold
            mb-6
            ">
              Quick Links
            </h3>

            <div className="
            flex
            flex-col
            gap-4
            ">

              <Link
                href="/#about"

                className="
                text-gray-400

                hover:text-blue-400
                hover:translate-x-2

                transition-all
                duration-300
                "
              >
                About
              </Link>

              <Link
                href="/#skills"

                className="
                text-gray-400

                hover:text-blue-400
                hover:translate-x-2

                transition-all
                duration-300
                "
              >
                Skills
              </Link>

              <Link
                href="/#education"

                className="
                text-gray-400

                hover:text-blue-400
                hover:translate-x-2

                transition-all
                duration-300
                "
              >
                Education
              </Link>

              <Link
                href="/#projects"

                className="
                text-gray-400

                hover:text-blue-400
                hover:translate-x-2

                transition-all
                duration-300
                "
              >
                Projects
              </Link>

              <Link
                href="/#contact"

                className="
                text-gray-400

                hover:text-blue-400
                hover:translate-x-2

                transition-all
                duration-300
                "
              >
                Contact
              </Link>

            </div>

          </div>

          {/* SOCIAL */}

          <div>

            <h3 className="
            text-2xl
            font-semibold
            mb-6
            ">
              Connect
            </h3>

            <div className="
            flex
            flex-wrap
            gap-5
            ">

              {/* GITHUB */}

              <a
                href="https://github.com/mahdihasanprogrammer"
                target="_blank"

                className="
               w-10 h-10

                rounded-2xl

                bg-white/5

                border
                border-white/10

                flex
                items-center
                justify-center

                text-xl

                hover:bg-blue-500
                hover:-translate-y-2

                transition-all
                duration-300
                "
              >

                <FaGithub />

              </a>

              {/* LINKEDIN */}

              <a
                href="https://www.linkedin.com/in/mahdi-hasan-web"
                target="_blank"

                className="
               w-10 h-10

                rounded-2xl

                bg-white/5

                border
                border-white/10

                flex
                items-center
                justify-center

                text-xl

                hover:bg-blue-500
                hover:-translate-y-2

                transition-all
                duration-300
                "
              >

                <FaLinkedin />

              </a>

              {/* FACEBOOK */}

              <a
                href="https://www.facebook.com/hasan.shardar.1"
                target="_blank"

                className="
               w-10 h-10

                rounded-2xl

                bg-white/5

                border
                border-white/10

                flex
                items-center
                justify-center

                text-xl

                hover:bg-blue-500
                hover:-translate-y-2

                transition-all
                duration-300
                "
              >

                <FaFacebookF />

              </a>

              {/* EMAIL */}

              <Link
                href="
                https://mail.google.com/mail/?view=cm&fs=1&to=mahdihasan.code@gmail.com"
                
                className="
                w-10 h-10 rounded-2xl bg-white/5 border border-white/10
                flex items-center  justify-center text-xl
                 hover:bg-blue-500  hover:-translate-y-2 
                 transition-all  duration-300">
                <FaEnvelope />

              </Link>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="
        mt-10

        flex
        flex-col
        md:flex-row

        items-center
        justify-between

        gap-5
        ">

          <p className="
          text-gray-500
          text-center
          ">
            © 2026 Mahdi Hasan. All Rights Reserved.
          </p>

          {/* TOP BUTTON */}

          <button
            onClick={scrollToTop}
            className=" w-10 h-10 rounded-full btn-gradient
            flex  items-center justify-center text-xl
            hover:-translate-y-2 transition-all duration-300">
             <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;