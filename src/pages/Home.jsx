
import React from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../components/ItemCard.jsx';
import { items } from '../data/items.js';

// Fix image paths for GitHub Pages
const getImagePath = (image) => {
  if (!image) return '';

  if (image.startsWith('http')) return image;

  return `${import.meta.env.BASE_URL}${image.replace(/^\/+/, '')}`;
};

function Home() {
  const series = items.filter((item) => item.medium === 'Series');
  const movies = items.filter((item) => item.medium === 'Movie');
  const featured = items.find((item) => item.name === 'Squid Game');
  const picks = [items[0], items[2], items[7], items[9]].filter(Boolean);

  return (
    <main className="page-shell home-page">

      <section className="home-hero">
        <div className="hero-copy">

          <div className="hero-kicker">
            <span className="kicker-line" /> MY WATCH JOURNAL
          </div>

          <h1>
            Stories worth<br />
            <em>keeping.</em>
          </h1>

          <p>
            A personal corner for the movies I love, the series I get attached to,
            and the little thoughts I want to remember.
          </p>

          <div className="hero-actions">
            <Link to="/items" className="button button-primary">
              Explore the shelf <span>↗</span>
            </Link>

            <Link to="/diary" className="hero-secondary">
              Open my diary <span>→</span>
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>{items.length.toString().padStart(2, '0')}</strong>
              <span>titles saved</span>
            </div>

            <div>
              <strong>{movies.length.toString().padStart(2, '0')}</strong>
              <span>movies</span>
            </div>

            <div>
              <strong>{series.length.toString().padStart(2, '0')}</strong>
              <span>series</span>
            </div>
          </div>

        </div>

        <div className="hero-art" aria-label="Featured title artwork">

          <div className="hero-note">
            CURRENTLY ON MY MIND <span>✳</span>
          </div>

          <div className="hero-poster hero-poster-back">
            <img
              src={getImagePath('/posters/harry-potter.webp')}
              alt="Fantasy castle artwork"
            />
          </div>

          <div className="hero-poster hero-poster-front">
            {featured && (
              <>
                <img
                  src={getImagePath(featured.image)}
                  alt={`${featured.name} artwork`}
                />

                <div className="featured-caption">
                  <span>THE LITTLE FAVOURITE</span>
                  <strong>{featured.name}</strong>
                </div>
              </>
            )}
          </div>

          <div className="hero-sticker">
            good<br />
            stories<br />
            only ↗
          </div>

        </div>
      </section>

      <section className="category-section">

        <div className="section-heading">
          <div>
            <p className="eyebrow">PICK YOUR MOOD</p>
            <h2>What are we watching?</h2>
          </div>

          <Link to="/items" className="text-link">
            View everything <span>→</span>
          </Link>
        </div>

        <div className="category-cards">

          <Link to="/movies" className="category-card movie-category">
            <div className="category-image">
              <img
                src={getImagePath('/posters/spider-man.webp')}
                alt="Superhero movie artwork"
              />
            </div>

            <div className="category-copy">
              <span>THE BIG SCREEN</span>
              <h3>Movies</h3>
              <p>{movies.length} favourites to revisit</p>
              <b>↗</b>
            </div>
          </Link>

          <Link to="/series" className="category-card series-category">
            <div className="category-image">
              <img
                src={getImagePath('/posters/weak-hero.webp')}
                alt="Series artwork"
              />
            </div>

            <div className="category-copy">
              <span>JUST ONE MORE EPISODE</span>
              <h3>Series</h3>
              <p>{series.length} worlds to get lost in</p>
              <b>↗</b>
            </div>
          </Link>

        </div>
      </section>

      <section className="home-picks">

        <div className="section-heading">
          <div>
            <p className="eyebrow">A FEW PERSONAL PICKS</p>
            <h2>Back on the shelf</h2>
          </div>

          <Link to="/items" className="text-link">
            See all titles <span>→</span>
          </Link>
        </div>

        <div className="item-grid home-grid">
          {picks.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>

      </section>

      <section className="diary-teaser">

        <div className="diary-doodle" aria-hidden="true">
          ✎
        </div>

        <div>
          <p className="eyebrow">A NOTE TO MY FUTURE SELF</p>
          <h2>Some stories deserve a little note.</h2>
          <p>
            Save your thoughts, favourite moments and watch memories
            in your own diary.
          </p>
        </div>

        <Link to="/diary" className="button button-dark">
          Go to diary <span>↗</span>
        </Link>

      </section>

    </main>
  );
}

export default Home;
