"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardContent from "@/components/dashboard/DashboardContent";
import { supabase } from "@/lib/supabase/server";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

export default function DashboardPage() {
  const [active, setActive] = useState("Dashboard");
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCourses() {
      const { data, error } = await supabase
        .from("courses")
        .select("*");

      if (!error && data) {
        setCourses(data);
      }

      setLoading(false);
    }

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">
        Loading Courses...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="flex">
        <Sidebar
          active={active}
          setActive={setActive}
        />

        <section className="flex-1 p-6">
          <DashboardContent
            active={active}
            courses={courses}
          />
        </section>
      </div>
    </main>
  );
}