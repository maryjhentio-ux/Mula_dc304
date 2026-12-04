import Link from "next/link";
import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  // Trigger the error screen for the broken project
  if (slug === "broken") {
    throw new Error("Something went wrong while loading this project.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // 2-second demo delay to show the loading screen
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main>
      <h1>{project.name}</h1>

      <p>{project.description}</p>

      <Link href="/projects">Back to Projects</Link>
    </main>
  );
}