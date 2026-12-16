
import React from 'react';
import { Link } from 'react-router-dom';

const getImagePath = (image) => {
  if (!image) return '';

  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }

  return `${import.meta.env.BASE_URL}${image.replace(/^\/+/, '')}`;
};

function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="item-card">
      <div className="poster-frame">
        <img
          src={getImagePath(item.image)}
          alt={`${item.name} artwork`}
          loading="lazy"
        />

        <span className="poster-type">{item.medium}</span>
      </div>

      <div className="card-info">
        <div className="card-meta">
          <span>{item.category}</span>
          <span>{item.year}</span>
        </div>

        <h3>{item.name}</h3>
        <p>{item.language}</p>
      </div>
    </Link>
  );
}

export default ItemCard;
