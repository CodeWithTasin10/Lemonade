import React from 'react';
import CollectionView from '../components/CollectionView.jsx';

function Series() {
  return (
    <CollectionView
      filter="Series"
      eyebrow="ONE MORE EPISODE"
      title="The series"
      intro="The worlds, characters and cliffhangers that kept me coming back."
    />
  );
}

export default Series;
