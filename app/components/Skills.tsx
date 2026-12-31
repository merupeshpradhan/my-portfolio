"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaLayerGroup,
  FaServer,
  FaTools,
  FaKey,
  FaHtml5,
  FaCss3Alt,
  FaDocker,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiPrisma,
  SiExpress,
  SiPostman,
  SiMongoose,
  SiVercel,
  SiCloudinary,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <FaLayerGroup className="text-cyan-400" />,
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
      {
        name: "JavaScript (ES6+)",
        icon: <SiJavascript className="text-yellow-400" />,
      },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
      { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-sky-400" />,
      },
    ],
  },
  {
    title: "Backend & Databases",
    icon: <FaServer className="text-indigo-400" />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-emerald-400" /> },
      { name: "Express.js", icon: <SiExpress className="text-slate-300" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-400" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
      { name: "Prisma ORM", icon: <SiPrisma className="text-white" /> },
      { name: "Mongoose", icon: <SiMongoose className="text-red-500" /> },
      { name: "REST APIs", icon: <FaServer className="text-teal-400" /> },
      {
        name: "JWT / BetterAuth / OAuth",
        icon: <FaKey className="text-yellow-400" />,
      },
    ],
  },
  {
    title: "Tools & Cloud",
    icon: <FaTools className="text-fuchsia-400" />,
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
      { name: "GitHub", icon: <FaGithub className="text-white" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
      { name: "Vercel", icon: <SiVercel className="text-white" /> },
      { name: "Cloudinary", icon: <SiCloudinary className="text-blue-400" /> },
      { name: "Docker", icon: <FaDocker className="text-sky-400" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-28 px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto relative z-10 w-full"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          My Tech Stack
        </h2>
        <div className="w-12 h-1 bg-cyan-400 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
      </div>

      {/* Equal-Height Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            className="h-full p-6 rounded-2xl bg-[#05050a]/40 backdrop-blur-md border border-white/5 shadow-2xl relative overflow-hidden group hover:border-white/10 transition-all duration-300"
          >
            <div className="absolute -right-12 -top-12 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:bg-cyan-500/5 transition-colors" />

            {/* Category Header */}
            <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
              <div className="text-xl p-2 bg-white/5 rounded-lg">
                {category.icon}
              </div>
              <h3 className="font-bold text-white tracking-wide text-sm sm:text-base">
                {category.title}
              </h3>
            </div>

            {/* Skill Badges */}
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 hover:-translate-y-0.5 text-xs font-semibold text-gray-300 hover:text-white transition-all duration-200 cursor-default"
                >
                  <span className="text-sm shrink-0">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
