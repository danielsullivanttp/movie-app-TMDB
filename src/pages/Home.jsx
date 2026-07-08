import {useState} from 'react';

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
export default Home;