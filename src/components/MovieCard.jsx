export default function MovieCard(props) {
    return (
        <div className="movie-card">Poster: {props.movie.poster} - Title: {props.movie.title} - Rating: {props.movie.rating} </div>
    )
}