import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>

      <p>Page Not Found</p>

      <Link
        to="/"
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;