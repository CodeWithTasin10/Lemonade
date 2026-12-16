import React from 'react';

function About() {
  return (
    <main className="page-shell about-page">
      <section className="page-intro">
        <p className="eyebrow">A LITTLE INTRODUCTION</p>
        <h1>Behind the<br /><em>lemonade.</em></h1>
        <p>This is a small personal collection, made for stories that stayed with me.</p>
      </section>

      <section className="about-card">
        <div className="about-mark" aria-hidden="true">l.</div>
        <div className="about-copy">
          <span className="about-label">THE PERSON BEHIND THE PAGE</span>
          <h2>Mashfek Uddin Tasin </h2>
          <div className="about-facts">
            <div><span>STUDENT ID</span><strong>C253168 </strong></div>
            <div><span>TOPIC</span><strong>Movies &amp; Series</strong></div>
            <div><span>COURSE</span><strong>CSE-2340 · Software Development 1</strong></div>
          </div>
          <p className="about-reason">I chose this topic because watching movies and series is one of my favourite ways to spend time, and I wanted a place to keep the titles and thoughts I enjoy.</p>
        </div>
      </section>
      <p className="about-footnote">Made as a React mini project · Autumn 2026</p>
    </main>
  );
}

export default About;
