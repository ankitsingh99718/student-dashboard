"use client";

import { motion } from "framer-motion";
import {
  Code,
  Rocket,
  BookOpen,
  Database,
  LucideIcon,
} from "lucide-react";

interface CourseCardProps {
  title: string;
  progress: number;
  icon_name?: string;
}

const iconMap: Record<string, LucideIcon> = {
  Code,
  Rocket,
  BookOpen,
  Database,
};

export default function CourseCard({
  title,
  progress,
  icon_name,
}: CourseCardProps) {
  const Icon = iconMap[icon_name || "Code"] || Code;

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        y: -4,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
      relative
      overflow-hidden
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900
      p-6
      shadow-xl
      hover:border-cyan-500/40
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />

      <div className="relative z-10">
        <div className="mb-4 flex items-center gap-3">
          <Icon className="text-cyan-400" size={24} />
          <h3 className="text-xl font-semibold">
            {title}
          </h3>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex justify-between text-sm text-zinc-400">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{
                duration: 1.3,
              }}
              className="h-full rounded-full bg-cyan-500"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}