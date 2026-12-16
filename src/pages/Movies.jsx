import React from 'react';
import CollectionView from '../components/CollectionView.jsx';

function Movies() {
  return (
    <CollectionView
      filter="Movie"
      eyebrow="MOVIE NIGHT"
      title="The movies"
      intro="Films for a good evening, a little nostalgia, or a story worth revisiting."
    />
  );
}

export default Movies;
