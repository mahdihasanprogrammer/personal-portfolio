"use client";

import { motion, AnimatePresence } from "framer-motion";

import { useEffect, useState } from "react";

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "React Developer",
  "Next.js Developer",
];

const RoleText = () => {

  const [index, setIndex] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setIndex((prev) => (prev + 1) % roles.length);

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="h-auto w-auto overflow-hidden">

      <AnimatePresence mode="wait">

        <motion.h2
          key={roles[index]}

          initial={{ opacity: 0, x: 60 }}   // from right
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}     // goes left

          transition={{ duration: 0.5 }}

          className="
          text-lg md:text-2xl
          font-bold
          gradient-text
          "
        >

          {roles[index]}

        </motion.h2>

      </AnimatePresence>

    </div>

  );
};

export default RoleText;