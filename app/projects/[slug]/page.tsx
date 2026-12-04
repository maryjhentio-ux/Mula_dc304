import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  // Show the error page
  if (slug === "error") {
    throw new Error("Demo error");
  }

  // Show the 404 page
  if (slug === "not-found") {
    notFound();
  }

  // Demonstrate the loading page
  if (slug === "loading") {
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }

  return (
    <div>
      <h1>Project Details</h1>
      <p>Project: {slug}</p>
    </div>
  );
}