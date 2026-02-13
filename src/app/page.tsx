export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-bold tracking-tight">
          Welcome to <span className="text-blue-400">Our App</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-md mx-auto">
          A modern Next.js application powered by Vercel.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <button className="rounded-full bg-blue-500 px-6 py-3 font-semibold hover:bg-blue-600 transition">
            Get Started
          </button>
          <button className="rounded-full border border-gray-600 px-6 py-3 font-semibold hover:border-gray-400 transition">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
