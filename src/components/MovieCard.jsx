import {Link} from "react-router-dom"

function MovieCard({movie, toggleFavorite, isFavorite }) {
   console.log(movie, toggleFavorite, isFavorite);
    const favorited = isFavorite(movie.id); 

   function handleFavorite(e){
    e.preventDefault();
    toggleFavorite(movie);
   }

    return (
        <Link to={`/movie/${movie.id}`} className="movie-card">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                 alt={movie.title}
            />
            <h3>{movie.title}</h3>
            <p>{movie.vote_average}</p>
            <button onClick={handleFavorite} style={{margin: 8}}>
                {favorited ? "❤️ Saved" : "🤍 Save"}
            </button>
        </Link>
    )
}

export default MovieCard