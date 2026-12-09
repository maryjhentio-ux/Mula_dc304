import { projects } from "@/lib/projects";
import ProjectsSearch from "./project-search";

export default function ProjectsPage() {
  return (
    <div>
      <h1>My Projects</h1>
      
      <ProjectsSearch projects={projects} />
    </div>
  );
}
