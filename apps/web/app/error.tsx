"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: ErrorProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">

      <h1 className="text-4xl font-bold">
        Oops!
      </h1>

      <p className="mt-4 text-gray-600">
        Something went wrong while loading this page.
      </p>

      <p className="mt-2 text-sm text-red-500">
        {error.message}
      </p>

      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
      >
        Try Again
      </button>

    </main>
  );
}