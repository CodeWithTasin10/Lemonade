import React from 'react';
import CollectionView from '../components/CollectionView.jsx';

function Items() {
  return (
    <CollectionView
      filter="All"
      eyebrow="THE WHOLE SHELF"
      title="All the favourites"
      intro="A mix of films and series I have enjoyed, all in one place."
    />
  );
}

export default Items;
