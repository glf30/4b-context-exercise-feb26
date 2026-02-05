import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/watchlist">Watchlist</Link>
      <Link to="/addmovie">Add Movie</Link>
    </nav>
  );
};

export default Navbar;
