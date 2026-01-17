import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-4xl font-bold">Welcome</h1>
      <p className="text-lg text-gray-600">
        Get started by signing in or visiting your dashboard
      </p>
      <div className="flex gap-4">
        <Link
          href="/dashboard"
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Dashboard
        </Link>
        <Link
          href="/sign-in"
          className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
