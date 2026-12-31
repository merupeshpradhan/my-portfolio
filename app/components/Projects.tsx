"use client";

import { useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue, wrap } from "framer-motion";
import ProjectCard from "./ProjectCard";

const featuredProjects = [
  {
    title: "NoteSpace",
    desc: "AI-powered note-taking and productivity platform with Google OAuth, Gemini AI integration, and multi-database support.",
    image: "/projects/Notespace.png",
    live: "",
    github: "https://github.com/merupeshpradhan",
  },
  {
    title: "CineTrack",
    desc: "Movie and TV show tracking app with Prisma ORM, Neon PostgreSQL, Cloudinary media storage, and Nodemailer OTP auth.",
    image: "/projects/Cinetrack.png",
    live: "https://cinetrack-pro.vercel.app",
    github: "https://github.com/merupeshpradhan",
  },
  {
    title: "Pic-Note",
    desc: "Full-stack social media web application using React, Next.js, Node.js, Express, PostgreSQL, Prisma ORM, and Cloudinary.",
    image: "/projects/PicNote.png",
    live: "",
    github: "https://github.com/merupeshpradhan",
  },
];

const otherProjects = [
  {
    title: "CineTrack",
    desc: "A modern full-stack movie watchlist app built with Next.js, Prisma, PostgreSQL, Better Auth, and Cloudinary. Users can search movies, create personal watchlists, manage favorites, and securely sign in with Google or email.",
    image: "/projects/CineTrack.png",
    live: "https://cinetrack-pro.vercel.app",
    github: "https://github.com/merupeshpradhan/CineTrack",
  },
  {
    title: "Chronos Engine (Timer)",
    desc: "A futuristic dark theme Stopwatch + Timer application with animated circular progress indicators.",
    image: "/projects/StopwatchTimer.png",
    live: "",
    github: "https://github.com/merupeshpradhan/Stopwatch-and-Timer-App",
  },
  {
    title: "Tic Tac Toe Grid",
    desc: "Classic interactive Tic Tac Toe game built with vector layouts and smart local state machines.",
    image: "/projects/TicTacToe.png",
    live: "",
    github: "https://github.com/merupeshpradhan/Tic-Tac-Toe",
  },
  {
    title: "Location Tracker",
    desc: "Real-time location tracking app with live map updates, accurate geolocation, and interactive route visualization.",
    image: "/projects/locationtracker.png",
    live: "",
    github: "https://github.com/merupeshpradhan/Location-Tracker",
  },
  {
    title: "1 Million Checkboxes",
    desc: "Scalable real-time checkbox application built with WebSockets, Redis Pub/Sub, authentication, and optimized state synchronization.",
    image: "/projects/WebCheckbox.png",
    live: "",
    github: "https://github.com/merupeshpradhan/1-Million-Checkboxes",
  },
];

export default function Projects() {
  const [viewMode, setViewMode] = useState<"grid" | "marquee">("grid");
  const trackRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const isDragging = useRef(false);
  const isHovered = useRef(false);

  const endlessProjects = [
    ...otherProjects,
    ...otherProjects,
    ...otherProjects,
  ];

  useAnimationFrame(() => {
    if (viewMode !== "marquee" || isDragging.current || isHovered.current) {
      return;
    }

    if (trackRef.current) {
      const baseWidth = trackRef.current.scrollWidth / 3;
      if (baseWidth <= 0) return;

      const nextX = wrap(-baseWidth, 0, x.get() - 0.9);
      x.set(nextX);
    }
  });

  const handleDragEnd = () => {
    isDragging.current = false;
    if (!trackRef.current) return;

    const baseWidth = trackRef.current.scrollWidth / 3;
    if (baseWidth <= 0) return;

    x.set(wrap(-baseWidth, 0, x.get()));
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-28 overflow-hidden text-white relative z-10 w-full"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + View Switcher */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-cyan-400 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.6)]" />

          <div className="inline-flex mt-8 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === "grid"
                  ? "bg-cyan-500 text-slate-950"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Featured
            </button>
            <button
              type="button"
              onClick={() => setViewMode("marquee")}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === "marquee"
                  ? "bg-cyan-500 text-slate-950"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              More Projects
            </button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                desc={project.desc}
                image={project.image}
                live={project.live}
                github={project.github}
              />
            ))}
          </div>
        ) : (
          <div
            className="overflow-hidden relative w-full cursor-grab active:cursor-grabbing select-none mask-[linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
            onMouseEnter={() => {
              isHovered.current = true;
            }}
            onMouseLeave={() => {
              isHovered.current = false;
            }}
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              drag="x"
              onDragStart={() => {
                isDragging.current = true;
              }}
              onDragEnd={handleDragEnd}
              dragTransition={{ power: 0.05, timeConstant: 300 }}
              className="flex items-stretch gap-6 sm:gap-8 py-4 w-max pr-6 sm:pr-8"
            >
              {endlessProjects.map((project, index) => (
                <ProjectCard
                  key={`${project.title}-${index}`}
                  title={project.title}
                  desc={project.desc}
                  image={project.image}
                  live={project.live}
                  github={project.github}
                  className="w-65 sm:w-75 lg:w-[320px] shrink-0"
                />
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
