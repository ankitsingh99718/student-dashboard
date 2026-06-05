"use client";

import { Home, BookOpen, BarChart3, Settings } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    name: "Dashboard",
    icon: Home,
  },
  {
    name: "Courses",
    icon: BookOpen,
  },
  {
    name: "Analytics",
    icon: BarChart3,
  },
  {
    name: "Settings",
    icon: Settings,
  },
];

type SidebarProps = {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
};

export default function Sidebar({
  active,
  setActive,
}: SidebarProps) {
  return (
    <nav className="hidden lg:flex flex-col w-64 border-r border-zinc-800 bg-zinc-950 p-4">
      <h2 className="mb-8 text-xl font-bold text-cyan-400">
        LearnX
      </h2>

      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className="relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-zinc-300 hover:text-white"
            >
              {active === item.name && (
                <motion.div
                  layoutId="sidebar-highlight"
                  className="absolute inset-0 rounded-xl border border-cyan-500/20 bg-cyan-500/10"
                />
              )}

              <Icon size={18} className="relative z-10" />
              <span className="relative z-10">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}