import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found | Omkar Bokil";
  }, []);

  return (
    <main className="min-h-[calc(100vh-8rem)] bg-bg text-text px-5 flex flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm font-medium text-emerald-600">404</p>
      <h1 className="text-3xl font-semibold">Page not found<span className="text-emerald-600 text-5xl">.</span></h1>
      <p className="text-sm text-text/60 max-w-sm">The page you're looking for doesn't exist or has moved.</p>
      <Link
        to="/"
        className="mt-2 px-4 py-2 rounded-lg text-xs font-medium bg-text/10 text-text/80 hover:bg-emerald-600 hover:text-white transition-colors duration-300"
      >
        Back to home
      </Link>
    </main>
  );
}
