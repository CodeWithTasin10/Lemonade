import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import ItemCard from './ItemCard.jsx';
import { items } from '../data/items.js';

function CollectionView({ filter = 'All', title, intro, eyebrow }) {
  const [searchText, setSearchText] = useState('');
  const baseItems = filter === 'All' ? items : items.filter((item) => item.medium === filter);
  const filteredItems = baseItems.filter((item) => {
    const searchableText = [
      item.name,
      item.category,
      item.year,
      item.medium,
      item.language,
      item.description,
    ].join(' ').toLowerCase();

    return searchableText.includes(searchText.trim().toLowerCase());
  });

  const tabs = [
    { label: 'All titles', to: '/items', value: 'All' },
    { label: 'Movies', to: '/movies', value: 'Movie' },
    { label: 'Series', to: '/series', value: 'Series' },
  ];

  return (
    <main className="page-shell collection-page">
      <section className="page-intro collection-intro">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}<span>.</span></h1>
        <p>{intro}</p>
      </section>

      <div className="collection-tabs" aria-label="Collection categories">
        {tabs.map((tab) => (
          <NavLink key={tab.value} to={tab.to} end className={({ isActive }) => isActive ? 'collection-tab active' : 'collection-tab'}>
            {tab.label}
            {tab.value === 'Movie' && <span>{items.filter((item) => item.medium === 'Movie').length}</span>}
            {tab.value === 'Series' && <span>{items.filter((item) => item.medium === 'Series').length}</span>}
            {tab.value === 'All' && <span>{items.length}</span>}
          </NavLink>
        ))}
      </div>

      <section className="collection-toolbar" aria-label="Search collection">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Try a title, genre or language..."
            aria-label="Search collection"
          />
          {searchText && (
            <button className="clear-search" type="button" onClick={() => setSearchText('')} aria-label="Clear search">×</button>
          )}
        </label>
        <p className="result-count">Showing <strong>{filteredItems.length}</strong> of <strong>{baseItems.length}</strong></p>
      </section>

      {filteredItems.length > 0 ? (
        <div className="item-grid collection-grid">
          {filteredItems.map((item) => <ItemCard key={item.id} item={item} />)}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-sparkle">✳</span>
          <h2>Nothing on this shelf.</h2>
          <p>No title matches “{searchText}”. Try another search.</p>
          <button className="button button-outline" type="button" onClick={() => setSearchText('')}>Clear search</button>
        </div>
      )}
    </main>
  );
}

export default CollectionView;
