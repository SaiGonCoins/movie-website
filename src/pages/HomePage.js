import React from 'react';
import { Link } from 'react-router-dom';
import { moviesData } from '../mockData';

export default function HomePage() {
  return (
    <div className="page-container">
      <h1>Danh Sách Phim Nổi Bật</h1>
      <div className="movie-grid">
        {moviesData.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img src={movie.image} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            <Link to={`/movie/${movie.id}`} className="btn-detail">
              Xem chi tiết
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}