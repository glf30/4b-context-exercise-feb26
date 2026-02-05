import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import WatchListContext from "./context/WatchList";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddMovieForm from "./components/AddMovieForm";
import WatchList from "./components/WatchList";

function App() {
  // THIS is what you want to keep track of in context
  const [watchList, setWatchList] = useState([]);

  // SUGGESTION: set up all of your functions for modifying your array in App.jsx and add them all to context
  const addMovie = (movie) => {
    // add the movie to our watchList
    setWatchList([...watchList, movie])
  }

  const removeMovie = (id) => {
    // remove movie based on its id
    const results = watchList.filter((movie) => movie.id !== id);
    setWatchList(results)
  }

  const toggleWatched = (id) => {
    // flip the status of .watched

    const results = watchList.map((movie) => {
      if(movie.id === id){
        return {
          ...movie,
          watched: !movie.watched
        }
      }
      return movie;
    })
    setWatchList(results)
  }

  return (
    <>
      <WatchListContext value={{ watchList, addMovie, removeMovie, toggleWatched }}>
        <h1>WatchList Project</h1>
        <Navbar />
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />}/>
          {/* WatchList  */}
          <Route path="/watchlist" element={<WatchList />}/>
          {/* Add Movie Page */}
          <Route path="/addmovie" element={<AddMovieForm />}/>
        </Routes>
      </WatchListContext>
    </>
  );
}

export default App;
