import React from "react";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const onFavoriteClick = () => {
    alert(`Added "${movie.title}" to favorites!`);
  };

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={movie.url}
          alt={movie.title}
          className="movie-img"
        />

        <div className="movie-overlay">
          <button className="favorite-btn" onClick={onFavoriteClick}>
            ❤️
          </button>
        </div>
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-date">{movie.release_date}</p>
      </div>
    </div>
  );
};

export default MovieCard;
