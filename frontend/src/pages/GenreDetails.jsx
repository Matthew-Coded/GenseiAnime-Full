import { Link, useParams } from "react-router-dom";

export default function GenreDetails() {
  const { slug } = useParams();

  return (
    <div className="pt-24 px-6 max-w-5xl mx-auto">
      <Link to="/genres" className="text-white/70 hover:text-white">
        ← Back
      </Link>

      <h1 className="mt-6 text-3xl font-semibold">Genre: {slug}</h1>
      <p className="mt-2 text-white/60">
        We can rebuild genres later to match your backend data strategy.
      </p>
    </div>
  );
}
