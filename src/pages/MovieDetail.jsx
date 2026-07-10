import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const myKeyDS = import.meta.env.VITE_TMDB_KEY;
    const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${myKeyDS}`;

    async function loadMovies() {
      try {
        const res = await fetch(url);

        // TMDB returns 404 for invalid movie IDs
        if (!res.ok) {
          setError("Movie not found");
          setLoading(false);
          return;
        }

        const data = await res.json();

        // TMDB sometimes returns an error object even when res.ok is true
        if (data.status_code === 34) {
          setError("Movie not found");
          setLoading(false);
          return;
        }

        setMovie(data);
        setLoading(false);
      } catch (err) {
        setError("Movie not found");
        setLoading(false);
      }
    }

    loadMovies();
  }, [id]);

  if (loading) {
    return <p style={{ padding: 16 }}>Loading...</p>;
  }

  // ⭐ Back button included on NOT FOUND page
  if (error) {
    return (
      <div style={{ padding: 16 }}>
        <button onClick={() => navigate("/")}>Back</button>
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <button onClick={() => navigate("/")}>Back</button>

      <h1>{movie.title}</h1>
      <p>{movie.vote_average} - {movie.release_date}</p>

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        style={{ borderRadius: 8, marginTop: 10, maxWidth: 300 }}
      />

      <p style={{ marginTop: 12 }}>{movie.overview}</p>
    </div>
  );
}

export default MovieDetail;