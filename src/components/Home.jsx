import React, { useContext } from "react";
import WatchListContext from "../context/WatchList";

const Home = () => {
  const { watchList } = useContext(WatchListContext);
  const total = watchList.length;
  const watched = watchList.filter((movie) => movie.watched).length;
  const remaining = total - watched;


  return (
    <>
      <h1>Welcome!</h1>
      {watchList.length === 0 ? (
        <h2>Please add a movie to view your stats!</h2>
      ) : (
        <>
          <h2>Stats!</h2>
          <h3>Total Movies: {total} </h3>
          <h3>Watched: {watched}</h3>
          <h3>Remaining: {remaining}</h3>
        </>
      )}
    </>
  );
};

export default Home;
