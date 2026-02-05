import React, { useContext } from "react";
import WatchListContext from "../context/WatchList";

const WatchList = () => {
  const { watchList, removeMovie, toggleWatched } = useContext(WatchListContext);
  return (
    <>
      {watchList.length === 0 ? (
        <h1>List is empty</h1>
      ) : (
        <>
          <h2>Our List: </h2>
          {watchList.map((movie) => (
            <div key={movie.id}>
              <h2>{movie.title}</h2>
              <ul>
                <li>Genre: {movie.genre}</li>
                <li>Year: {movie.year}</li>
                <li>
                  Watched: {movie.watched ? "Yes" : "No"}{" "}
                  <button onClick={() => toggleWatched(movie.id)}>Toggle Watched</button>
                </li>
              </ul>
              <button onClick={() => removeMovie(movie.id)}>Remove</button>
            </div>
          ))}
        </>
      )}
    </>
  );
};

export default WatchList;
