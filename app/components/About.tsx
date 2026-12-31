"use client";

import { motion } from "framer-motion";
import { FaUser, FaGraduationCap, FaBriefcase } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-28 px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto relative z-10 w-full"
    >
      {/* 1. Section Title */}
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="w-12 h-1 bg-cyan-400 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
      </div>

      {/* 2. Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Story + Quick Highlights */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#05050a]/40 backdrop-blur-md border border-white/5 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-colors duration-500" />

          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <FaUser className="text-cyan-400 text-lg drop-shadow-[0_0_6px_rgba(34,211,238,0.4)]" />
            My Journey
          </h3>

          <p className="text-gray-400 leading-relaxed text-sm sm:text-base font-medium mb-4">
            I&apos;m a Full Stack Developer from Odisha focused on building
            end-to-end web applications using{" "}
            <span className="text-white font-semibold">Next.js</span>,{" "}
            <span className="text-white font-semibold">React</span>,{" "}
            <span className="text-white font-semibold">Node.js</span>, and
            relational/NoSQL databases like{" "}
            <span className="text-white font-semibold">PostgreSQL</span> and{" "}
            <span className="text-white font-semibold">MongoDB</span>.
          </p>

          <p className="text-gray-400 leading-relaxed text-sm sm:text-base font-medium mb-6">
            I enjoy planning database schemas, setting up secure authentication
            (JWT, OAuth, OTP), and building clean web apps that work smoothly on
            both mobile and desktop.
          </p>

          {/* Compact Quick Facts */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
            <div className="p-3 rounded-xl bg-white/2 border border-white/5">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                Availability
              </p>
              <p className="text-xs sm:text-sm font-semibold text-cyan-400 mt-1">
                Remote / Relocation
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white/2 border border-white/5">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                Base
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-1">
                Odisha, India
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Experience / Training & Education */}
        <div className="lg:col-span-6 flex flex-col gap-5 w-full">
          {/* Experience & Training */}
          <div className="flex items-center gap-3 px-2">
            <FaBriefcase className="text-cyan-400 text-lg" />
            <h3 className="text-lg font-bold text-white tracking-wide">
              Experience &amp; Training
            </h3>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="p-5 rounded-2xl bg-[#05050a]/30 backdrop-blur-md border border-white/5 hover:border-cyan-500/20 transition-all group shadow-lg"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="text-base font-black text-white group-hover:text-cyan-400 transition-colors">
                Full Stack Web Dev Cohort 2026
              </h4>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-800/30 whitespace-nowrap">
                Dec 2025 – Jun 2026
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-300 mt-2">
              ChaiCode
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              6-month intensive program • Full Stack Engineering
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="p-5 rounded-2xl bg-[#05050a]/30 backdrop-blur-md border border-white/5 hover:border-teal-500/20 transition-all group shadow-lg"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="text-base font-black text-white group-hover:text-teal-400 transition-colors">
                MERN Stack Developer Intern
              </h4>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-teal-400 bg-teal-950/40 px-2.5 py-1 rounded-md border border-teal-800/30 whitespace-nowrap">
                Aug 2023 – Sep 2023
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-300 mt-2">
              PrepLabs
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Remote</p>
          </motion.div>

          {/* Education */}
          <div className="flex items-center gap-3 px-2 mt-2">
            <FaGraduationCap className="text-indigo-400 text-xl" />
            <h3 className="text-lg font-bold text-white tracking-wide">
              Education
            </h3>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="p-5 rounded-2xl bg-[#05050a]/30 backdrop-blur-md border border-white/5 hover:border-cyan-500/20 transition-all group shadow-lg"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="text-base font-black text-white group-hover:text-cyan-400 transition-colors">
                Master of Computer Applications (MCA)
              </h4>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-800/30 whitespace-nowrap">
                2022 – 2024
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-300 mt-2">
              Silicon University
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Bhubaneswar, India • CGPA: 7.40
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="p-5 rounded-2xl bg-[#05050a]/30 backdrop-blur-md border border-white/5 hover:border-indigo-500/20 transition-all group shadow-lg"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="text-base font-black text-white group-hover:text-indigo-400 transition-colors">
                B.Sc. in Computer Science
              </h4>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-indigo-400 bg-indigo-950/40 px-2.5 py-1 rounded-md border border-indigo-800/30 whitespace-nowrap">
                2019 – 2022
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-300 mt-2">
              Government Autonomous College
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Angul, India • CGPA: 7.43
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
