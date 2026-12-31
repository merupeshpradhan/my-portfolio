"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowRight, FaDownload, FaCode } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-white px-6 pt-10 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10 w-full py-12">
        {/* Left Column: Typography Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 flex flex-col text-center md:text-left items-center md:items-start"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-cyan-400 mb-6">
            <FaCode className="animate-pulse" /> Full Stack Developer • Open to Remote / Relocation
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-tight mb-6">
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              Rupesh
            </span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 max-w-xl font-medium">
            Full Stack &amp; MERN Developer building fast, reliable web apps with{" "}
            <span className="text-white font-semibold">Next.js</span>,{" "}
            <span className="text-white font-semibold">React</span>,{" "}
            <span className="text-white font-semibold">TypeScript</span>,{" "}
            <span className="text-white font-semibold">Node.js</span>,{" "}
            <span className="text-white font-semibold">PostgreSQL</span>, and{" "}
            <span className="text-white font-semibold">MongoDB</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center w-full max-w-xs sm:max-w-none mx-auto md:mx-0">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-linear-to-r from-cyan-500 to-indigo-500 text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm tracking-wide transition-shadow shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              Explore My Projects
              <FaArrowRight className="group-hover:translate-x-1 transition-transform text-xs" />
            </motion.a>

            <motion.a
              whileHover={{
                scale: 1.03,
                backgroundColor: "rgba(255,255,255,0.06)",
              }}
              whileTap={{ scale: 0.98 }}
              href="/Rupesh_Pradhan_FullStack_Developer_Resume.pdf"
              download="Rupesh_Pradhan_FullStack_Developer_Resume.pdf"
              aria-label="Download Rupesh Pradhan Resume PDF"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-white/10 font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm tracking-wide text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              Download CV
              <FaDownload className="text-[10px] sm:text-xs text-gray-400" />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column: Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-5 flex justify-center relative"
        >
          <div className="absolute inset-0 bg-linear-to-tr from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl opacity-60" />

          <div className="relative p-3 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl group">
            <div className="w-48 h-48 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden relative">
              <Image
                src="/projects/Rupesh_Pradhan.jpeg"
                alt="Rupesh Pradhan portrait"
                width={320}
                height={320}
                priority
                className="object-cover object-top w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
