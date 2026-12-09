"use client";

import { useState } from "react";
import Link from "next/link";

type Project = {
  id: number;
  name: string;
  description: string;
};

export default function ProjectSearch({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProjects.length > 0 ? (
        filteredProjects.map((project) => (
          <div key={project.id}>
            <h2>
              <Link href={`/projects/${project.id}`}>
                {project.name}
              </Link>
            </h2>
            <hr />
          </div>
        ))
      ) : (
        <p>No projects found.</p>
      )}
    </div>
  );
}
