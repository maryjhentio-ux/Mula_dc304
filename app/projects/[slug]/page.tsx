import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import FavoriteButton from "./favorite-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.id === Number(slug)
  );

  if (!project) {
    notFound();
  }

  return (
    <div>
     <h1>{project.name}</h1>

      <p>{project.description}</p>

      <FavoriteButton />
    </div>
  );
}
