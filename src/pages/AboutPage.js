import React from 'react';

export default function AboutPage() {
  return (
    <div className="page-container">
      <h1>Giới Thiệu Nhóm</h1>
      <p>Chúng tôi là nhóm sinh viên thực hiện bài thực hành Xây dựng Website Giới thiệu Phim với React và Git Flow.</p>
      
      <div className="team-info">
        <h3>Thành viên nhóm:</h3>
        <ul>
          <li><strong>Thành viên A:</strong> Header, Footer & Layout</li>
          <li><strong>Thành viên B:</strong> HomePage & Mock Data</li>
          <li><strong>Thành viên C:</strong> AboutPage & Nội dung nhóm</li>
          <li><strong>Thành viên D:</strong> DetailPage & Điều hướng</li>
        </ul>
      </div>
    </div>
  );
}