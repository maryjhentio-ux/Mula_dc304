"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h1>Error</h1>
      <p>Demo error. This project failed to load. Please try again.</p>

      <button onClick={() => reset()}>
        Retry
      </button>
    </div>
  );
}