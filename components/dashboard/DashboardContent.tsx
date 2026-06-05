"use client";

import BentoGrid from "./BentoGrid";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

export default function DashboardContent({
  active,
  courses,
}: {
  active: string;
  courses: Course[];
}) {
  if (active === "Courses") {
    return (
      <div>
        <h1 className="mb-6 text-4xl font-bold">
          Courses
        </h1>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div key={course.id}>
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                <h3 className="text-xl font-semibold">
                  {course.title}
                </h3>

                <p className="mt-3 text-zinc-400">
                  Progress: {course.progress}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (active === "Analytics") {
    return (
      <div>
        <h1 className="mb-6 text-4xl font-bold">
          Analytics
        </h1>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-zinc-400">
              Total Courses
            </h3>

            <p className="mt-2 text-4xl font-bold">
              {courses.length}
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-zinc-400">
              Avg Progress
            </h3>

            <p className="mt-2 text-4xl font-bold">
              67%
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-zinc-400">
              Streak
            </h3>

            <p className="mt-2 text-4xl font-bold">
              🔥 12
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (active === "Settings") {
    return (
      <div>
        <h1 className="mb-6 text-4xl font-bold">
          Settings
        </h1>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">
          <h2 className="text-2xl font-semibold">
            Profile
          </h2>

          <p className="mt-4 text-zinc-400">
            Name: Ankit
          </p>

          <p className="text-zinc-400">
            Role: Student
          </p>
        </div>
      </div>
    );
  }

  return <BentoGrid courses={courses} />;
}