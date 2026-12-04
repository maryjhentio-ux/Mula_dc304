
import Link from "next/link";

const projects = [
  {
    id: 1,
    name: "Mary Jhen's Coffee",
    description: "A coffee inventory management system.",
  },
  {
    id: 2,
    name: "PC Track",
    description: "A Personal Collection Business Management System.",
  },
  {
    id: 3,
    name: "Personal Website",
    description: "A personal website created using Next.js.",
  },
];

export default function ProjectsPage() {
  return (
    <div>
     <h1>My Projects</h1>

      {projects.map((project) => (
        <div key={project.id}>
          <h2>{project.name}</h2>
          <p>{project.description}</p>

          <Link href={`/projects/${project.id}`}>
            View Project
          </Link>

          <hr />
        </div>
      ))}
    </div>
  );
}
