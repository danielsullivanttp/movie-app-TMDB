import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import MovieDetail from "./pages/MovieDetail";
import { useState } from "react";
import Navbar from "./components/Navbar"




function App() {
   const [favorites, setFavorites] = useState([]);

   function toggleFavorite(movie) {
      setFavorites((prev) => {
         const exists = prev.find((m) => m.id === movie.id);
         if(exists) return prev.filter((m) => m.id !== movie.id); 
         return [...prev, movie];  
      });
   }

   function isFavorite(id){
    return favorites.some((m) => m.id === id);
   }


  return (
    <>
    <Navbar favoritesCount={favorites.length}/>
  <Routes>
    <Route path="/" element={<Home toggleFavorite={toggleFavorite} isFavorite={isFavorite}/>}/>
    <Route path="/movie/:id" element={<MovieDetail/>}/>
    <Route path="*" element={<h1 style={{padding: 16}}>Page Not Found</h1>}/>
  </Routes>
  </>
  );
}

export default App;