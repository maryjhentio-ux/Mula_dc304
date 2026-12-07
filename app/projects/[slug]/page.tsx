import FavoriteButton from "./favorite-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  return (
    <div>
      <h1>Project Details</h1>
      <p>Project: {slug}</p>

      <p>This is the project description.</p>

      <FavoriteButton />
    </div>
  );
}
