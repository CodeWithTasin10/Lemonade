# Lemonade — My Movies & Series Collection

Website Link: https://codewithtasin10.github.io/Lemonade/

**Name:** Mashfek Uddin Tasin 
**Student ID:** C253168 
**Topic:** Movies and Series I Like  
**Hardest part:** Building the dynamic detail pages and saving diary notes in the browser.

## About

Lemonade is a personal collection of movies and series I enjoy. It has separate Movies and Series shelves, a searchable all-titles page, individual title pages, an About page and a small Diary where I can add, edit and delete notes about what I watch.

The collection images are stored locally in `public/posters`. Diary notes are saved in the browser's `localStorage`, so they remain on the same browser and device after a refresh. There is no API, login or database.

## Run the project

Use Node.js v22 or higher.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## Build for submission

```bash
npm run build
```

## Main routes

- `/` — Home
- `/items` — Search all titles
- `/movies` — Movies only
- `/series` — Series only
- `/items/:id` — One title's details
- `/diary` — Add, edit and delete personal notes
- `/about` — Project and student information
- Anything else — 404 page

## Main structure

```text
src/
  components/
    CollectionView.jsx
    ItemCard.jsx
    Navbar.jsx
  data/
    items.js
  pages/
    About.jsx
    Diary.jsx
    Home.jsx
    ItemDetails.jsx
    Items.jsx
    Movies.jsx
    NotFound.jsx
    Series.jsx
  App.jsx
  main.jsx
  index.css
public/
  posters/
```

## Assignment features

- `NavLink` is used in the navbar and collection tabs.
- `ItemCard` receives an item through props and is rendered using `.map()` with a `key`.
- Search uses `useState` and filters the titles while typing.
- The result count updates with the search.
- The item detail page uses `useParams` and handles an invalid ID.
- CSS is written for this project and the layout adapts to mobile screens.
- Diary entries are stored in browser `localStorage`.

## Before submission

1. Add your student ID in `src/pages/About.jsx` and this README.
2. Do not upload `node_modules` to GitHub.
