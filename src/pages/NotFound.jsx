import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="page-shell not-found-page">
      <span className="not-found-number">404</span>
      <p className="eyebrow">WRONG TURN, MAYBE?</p>
      <h1>This page isn't on our shelf.</h1>
      <p>Let's get you back to the good stuff.</p>
      <Link to="/" className="button button-dark">Go home <span>↗</span></Link>
    </main>
  );
}

export default NotFound;
