import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="p-10">
      <h2 className="text-3xl font-bold mb-6">Skills</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((s) => (
          <div key={s.name}>
            <p>{s.name}</p>
            <div className="w-full bg-gray-300 h-2 rounded">
              <div
                className="bg-primary h-2 rounded"
                style={{ width: `${s.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}