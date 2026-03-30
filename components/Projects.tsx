import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="p-10">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.title} className="p-4 rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p>{p.desc}</p>
            <span className="text-sm">{p.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}