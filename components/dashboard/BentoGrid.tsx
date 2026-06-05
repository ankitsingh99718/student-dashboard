"use client";

import { motion } from "framer-motion";
import HeroTile from "./HeroTile";
import ActivityTile from "./ActivityTile";
import CourseCard from "./CourseCard";

import {
  containerVariants,
  itemVariants,
} from "@/animations/dashboard";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

export default function BentoGrid({
  courses,
}: {
  courses: Course[];
}) {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="
      grid
      gap-5
      md:grid-cols-2
      lg:grid-cols-4
      "
    >
      <motion.div variants={itemVariants}>
        <HeroTile />
      </motion.div>

      <motion.div variants={itemVariants}>
        <ActivityTile />
      </motion.div>

      {courses.map((course) => (
        <motion.div
          key={course.id}
          variants={itemVariants}
        >
          <CourseCard
            title={course.title}
            progress={course.progress}
            icon_name={course.icon_name}
          />
        </motion.div>
      ))}
    </motion.section>
  );
}