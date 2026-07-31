import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { moviesData } from '../mockData';

export default function DetailPage() {
  const { id } = useParams();
  const movie = moviesData.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="page-container">
        <h2>Không tìm thấy thông tin phim!</h2>
        <Link to="/">Quay về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="page-container detail-container">
      <img src={movie.image} alt={movie.title} className="detail-img" />
      <div className="detail-content">
        <h1>{movie.title}</h1>
        <p className="description"><strong>Tóm tắt:</strong> {movie.description}</p>
        <p className="full-detail"><strong>Chi tiết:</strong> {movie.detail}</p>
        <Link to="/" className="btn-back">← Quay lại danh sách</Link>
      </div>
    </div>
  );
}