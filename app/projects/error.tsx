"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function ProjectsError({
  error,
  retry,
}: ErrorProps) {
  return (
    <main>
      <h1>Something Went Wrong!</h1>

      <p>{error.message}</p>

      <button onClick={() => retry()}>
        Try Again
      </button>
    </main>
  );
}