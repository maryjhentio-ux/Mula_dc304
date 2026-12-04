import Link from "next/link";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <header>
        <h2>My Project Portfolio</h2>
        <Link href="/projects">View All Projects</Link>
        <hr />
      </header>

      {children}
    </section>
  );
}