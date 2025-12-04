import { Link } from "react-router-dom";
import { IconMoodPuzzled } from "@tabler/icons-react";

export default function NotFound() {
  return (
    <div className="text-center mt-5">
      <IconMoodPuzzled size={50} />
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="btn btn-dark">
        Go Home
      </Link>
    </div>
  );
}

