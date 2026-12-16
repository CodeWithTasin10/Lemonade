
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { items } from '../data/items.js';

function ItemDetails() {
  const { id } = useParams();
  const item = items.find((entry) => entry.id === Number(id));

  const getImagePath = (image) => {
    if (!image) return '';

    if (image.startsWith('http')) return image;

    return `${import.meta.env.BASE_URL}${image.replace(/^\/+/, '')}`;
  };

  if (!item) {
    return (
      <main className="page-shell not-found-page">
        <p className="eyebrow">NOT ON THIS SHELF</p>
        <h1>We couldn't find that one.</h1>
        <p>Maybe it belongs in another collection.</p>
        <Link to="/items" className="button button-dark">
          Back to all titles <span>↗</span>
        </Link>
      </main>
    );
  }

  const details = [
    ['Collection', item.medium],
    ['Genre', item.category],
    ['Year', item.year],
    ['Language', item.language],
  ];

  const backPath = item.medium === 'Movie' ? '/movies' : '/series';
  const backLabel = item.medium === 'Movie' ? 'movies' : 'series';

  return (
    <main className="page-shell detail-page">
      <Link to={backPath} className="back-link">
        ← Back to {backLabel}
      </Link>

      <section className="detail-layout">
        <div className="detail-poster-wrap">
          <img
            className="detail-poster"
            src={getImagePath(item.image)}
            alt={`${item.name} artwork`}
          />
        </div>

        <div className="detail-content">
          <p className="eyebrow">{item.medium} / {item.category}</p>
          <h1>{item.name}<span>.</span></h1>
          <p className="detail-description">{item.description}</p>
          <div className="detail-divider" />

          <dl className="detail-list">
            {details.map(([label, value]) => (
              <div className="detail-row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="detail-actions">
            <Link to="/diary" className="button button-primary">
              Write a diary note <span>↗</span>
            </Link>
            <Link to="/items" className="text-link">
              All titles →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ItemDetails;
