"use client";
import { useEffect } from "react";
interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function UserDetailError({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-xl mx-auto border rounded-3xl p-8 bg-white shadow-sm text-center">
        {/* Icon */} <div className="text-5xl mb-4"> ⚠️ </div> {/* Title */}
        <h1 className="text-3xl font-bold mb-3"> Failed to Load User </h1>
        {/* Description */}
        <p className="text-gray-500 mb-8">
          Something went wrong while loading this user profile.
        </p>
        {/* Technical Error */}
        {process.env.NODE_ENV === "development" && (
          <div className="mb-6 text-left bg-gray-100 rounded-2xl p-4 overflow-auto">
            <p className="text-sm font-medium mb-2"> Error details: </p>
            <pre className="text-xs whitespace-pre-wrap break-words text-red-600">
              {error.message}
            </pre>
          </div>
        )}
        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="px-5 py-3 rounded-xl bg-black text-white hover:opacity-90 transition"
          >
            Try Again
          </button>
          <a
            href="/users"
            className="px-5 py-3 rounded-xl border hover:bg-gray-50 transition"
          >
            Back to Users
          </a>
        </div>
      </div>
    </div>
  );
}
