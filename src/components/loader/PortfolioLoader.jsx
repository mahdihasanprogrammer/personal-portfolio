"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PortfolioLoader = () => {

  const [progress, setProgress] = useState(0);

  useEffect(() => {

    let value = 0;

    const interval = setInterval(() => {

      value += 2;

      if (value >= 100) {

        value = 100;

        clearInterval(interval);

      }

      setProgress(value);

    }, 36);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#030712]">

      {/* LEFT GLOW */}

      <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[120px]" />

      {/* RIGHT GLOW */}

      <div className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-purple-500/15 blur-[120px]" />

      <motion.div

        initial={{ opacity: 0, scale: .95 }}

        animate={{ opacity: 1, scale: 1 }}

        transition={{ duration: .45 }}

        className="w-[360px] rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl"

      >

        <motion.h1

          initial={{ opacity: 0, y: 15 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ delay: .15 }}

          className="text-center text-4xl font-bold"

        >

          Welcome.

        </motion.h1>

        <motion.p

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          transition={{ delay: .3 }}

          className="mt-3 text-center text-sm tracking-wide text-gray-400"

        >

          Crafting your experience

        </motion.p>

        {/* Progress Bar */}

        <div className="mt-10 h-[7px] w-full overflow-hidden rounded-full bg-white/10">

          <motion.div

            animate={{ width: `${progress}%` }}

            transition={{ ease: "linear" }}

            className="relative h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500"

          >            {/* GLOW */}

            <motion.div

              animate={{ x: ["-100%", "350%"] }}

              transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}

              className="absolute inset-y-0 w-16 bg-white/40 blur-md"

            />

          </motion.div>

        </div>

        {/* PERCENT */}

        <motion.p

          key={progress}

          initial={{ opacity: .5, scale: .9 }}

          animate={{ opacity: 1, scale: 1 }}

          className="mt-5 text-center text-lg font-semibold text-blue-400"

        >

          {progress}%

        </motion.p>

      </motion.div>

    </div>

  );

};

export default PortfolioLoader;