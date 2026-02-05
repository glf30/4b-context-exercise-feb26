import React, { useContext, useState } from "react";
import WatchListContext from "../context/WatchList";
import { useNavigate } from "react-router";

const AddMovieForm = () => {
  const [formData, setFormData] = useState({ title: "", genre: "", year: "" });

  const { addMovie } = useContext(WatchListContext);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedFormData = {
      ...formData,
      [name]: value,
    };
    setFormData(updatedFormData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // add the movie to our watch list

    const movie = {
      ...formData,
      id: Date.now(),
      watched: false,
    };
    addMovie(movie);

    setFormData({ title: "", genre: "", year: "" });

    navigate("/watchlist")
  };

  return (
    <>
      <h2>Please add a movie!</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>
        <div>
          <label>Genre: </label>
          <input
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>
        <div>
          <label>Year: </label>
          <input
            name="year"
            value={formData.year}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>
        <button>Add Movie</button>
      </form>
    </>
  );
};

export default AddMovieForm;
