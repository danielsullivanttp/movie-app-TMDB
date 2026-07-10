import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

function Home( { toggleFavorite, isFavorite } ) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const myKeyDS = import.meta.env.VITE_TMDB_KEY;
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${myKeyDS}`;

    async function loadMovies() {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed To Load Movies!`);
        }

        const data = await response.json();
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return <p style={{ padding: 16 }}>Loading popular movies…</p>;
  }

  if (error) {
    return <p style={{ padding: 16 }}>Error: {error}</p>;
  }

  return (
    <div>
      <h1>Movie App</h1>
      <div className="grid">
        {movies.map((movie, ) => (
          <MovieCard key={movie.id} movie={movie} toggleFavorite={toggleFavorite} isFavorite={isFavorite}  />
        ))}
      </div>
    </div>
  );
}

export default Home;

/*
function Home(props) {
const [movies, setMovies] = useState({});
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
    
   useEffect(() => {
      const myKeyDS = import.meta.env.VITE_TMDB_KEY;
      const url = `https://api.themoviedb.org/3/movie/popular?api_key${myKeyDS}`    
      
      async function loadMovies() {
        try{
          const res = await fetch(url);
          if(!res.ok){
            throw new Error(`failed to load movies ${res.status}`);
          }
          const data = await res.json();
          setMovies(data.results);
          } catch(err){
            setError(err.message);
            console.log('Fetch Failed!', err);  
          }
      }
      return 
  return fakeMovies.map((movie) => { (<div className="grid"><MovieCard key={movie.id} movie={movie}></MovieCard></div>)})
    })}
export default Home;*/
