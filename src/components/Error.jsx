import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-gray-500 px-4">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-6">
        Oops! The page you’re looking for doesn’t exist.
      </p>

      <Link
        to="/"
        className="px-6 py-3 bg-primary text-white rounded-2xl font-medium hover:bg-primary-dull transition"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default Error;
