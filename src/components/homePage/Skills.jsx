"use client";

import { skillByCategories } from "@/skills";
import Reveal from "../animation/Reveal";
import { motion } from "framer-motion";

const skillCategories = skillByCategories;

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* BACKGROUND BLUR */}
      <div className="blur-circle w-72 h-72 bg-blue-500/10 top-10 left-0" />
      <div className="blur-circle w-72 h-72 bg-purple-500/10 bottom-0 right-0" />

      <Reveal>
        {/* HEADER */}
        <div className="mb-16 max-w-3xl">
          <p className="text-blue-500 dark:text-blue-400 uppercase tracking-[5px] text-sm mb-4">
            Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900 dark:text-white">
            My Technical
            <span className="gradient-text"> Skills</span>
          </h2>

          <p className="text-slate-600 dark:text-gray-400 mt-5 leading-7">
            Technologies and tools I use to build modern, scalable and
            user-friendly web applications.
          </p>
        </div>

        {/* SKILL CARDS */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass rounded-[35px] p-7 hover:-translate-y-2 transition-all duration-500"
            >
              {/* TITLE */}
              <h3 className="text-2xl font-bold gradient-text mb-8">
                {category.title}
              </h3>

              {/* SKILLS */}
              <div className="space-y-7">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`text-2xl ${skill.color}`}>
                          {skill.icon}
                        </div>

                        <span className="text-slate-800 dark:text-gray-200 font-medium">
                          {skill.name}
                        </span>
                      </div>

                      <span className="text-sm text-slate-500 dark:text-gray-400 font-medium">
                        {skill.percentage}
                      </span>
                    </div>

                    {/* PROGRESS */}
                    <div className="w-full h-2 rounded-full bg-slate-200/80 dark:bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.percentage }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full rounded-full bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default Skills;