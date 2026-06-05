import { supabase } from "@/lib/supabase/server";

export default async function TestPage() {
  const { data, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    return (
      <div className="p-6 text-red-500">
        Error: {error.message}
      </div>
    );
  }

  return (
    <pre className="p-6 text-white bg-black">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}