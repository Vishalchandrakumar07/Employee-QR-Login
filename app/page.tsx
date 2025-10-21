"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900">
      <h1 className="text-3xl font-bold mb-6">🏢 Employee QR Login System</h1>

      <p className="mb-8 text-gray-600 text-center max-w-md">
        Secure QR-based check-in and attendance tracking built with Next.js,
        Supabase, and Make.com.
      </p>

      <div className="flex gap-4">
        <Link
          href="/generate-qr"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
        >
          Generate Employee QR
        </Link>

        <Link
          href="/scan"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow"
        >
          Scan QR Code
        </Link>
      </div>
    </main>
  );
}
