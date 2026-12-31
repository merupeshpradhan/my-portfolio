"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

type Props = {
  title: string;
  desc: string;
  image: string;
  live?: string;
  github?: string;
  className?: string;
};

export default function ProjectCard({
  title,
  desc,
  image,
  live,
  github,
  className = "",
}: Props) {
  return (
<<<<<<< HEAD
    <motion.div
      className={`w-full max-w-85 mx-auto h-full self-stretch bg-[#05050a]/40 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden group hover:border-cyan-500/20 transition-all duration-300 shadow-2xl flex flex-col justify-between ${className}`}
=======
    <motion.div 
    className="w-[240px] sm:w-[280px] lg:w-[350px] bg-[#05050a]/40 
              backdrop-blur-md border border-white/5 rounded-2xl 
              overflow-hidden group hover:border-cyan-500/20 
              transition-all duration-300 shadow-2xl shrink-0 flex 
              flex-col justify-between"
>>>>>>> f1a4b74761f30b512d06d045803580dc292e04d5
    >
      <div>
        {/* Compact Fixed-Height Image Box */}
        <div className="relative w-full h-40 sm:h-44 overflow-hidden bg-white/5">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 340px"
          />

          {/* Desktop Hover Overlay */}
          <div className="hidden sm:flex absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 items-center justify-center gap-4 backdrop-blur-sm">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-cyan-400 hover:scale-105 transition-all"
              >
                Live <FaExternalLinkAlt className="text-[10px]" />
              </a>
            )}

            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 text-white rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-white/10 hover:border-white/40 hover:scale-105 transition-all"
              >
                GitHub <FaGithub className="text-sm" />
              </a>
            )}
          </div>
        </div>

        {/* Text Area */}
        <div className="p-5">
          <h3 className="text-lg font-black text-white group-hover:text-cyan-400 transition-colors tracking-wide">
            {title}
          </h3>

          <p className="text-gray-400 mt-2 text-xs sm:text-sm leading-relaxed font-medium line-clamp-3">
            {desc}
          </p>
        </div>
      </div>

      {/* Always-Visible Action Bar */}
      {(live || github) && (
        <div className="px-5 pb-4 pt-2 flex items-center gap-3 border-t border-white/5 mt-auto">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Live Demo <FaExternalLinkAlt className="text-[10px]" />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-white transition-colors ml-auto"
            >
              <FaGithub className="text-sm" /> Source Code
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
