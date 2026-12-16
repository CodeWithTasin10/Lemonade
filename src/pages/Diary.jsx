import React, { useState } from 'react';
import { items } from '../data/items.js';

const STORAGE_KEY = 'lemonade-diary-entries';

function readEntries() {
  try {
    const savedEntries = localStorage.getItem(STORAGE_KEY);
    if (!savedEntries) return [];
    const parsedEntries = JSON.parse(savedEntries);
    return Array.isArray(parsedEntries) ? parsedEntries : [];
  } catch {
    return [];
  }
}

function Diary() {
  const [entries, setEntries] = useState(readEntries);
  const [watchedTitle, setWatchedTitle] = useState('');
  const [entryTitle, setEntryTitle] = useState('');
  const [entryText, setEntryText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  function saveEntries(nextEntries) {
    setEntries(nextEntries);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
    } catch {
      setMessage('Could not save in this browser. Check your browser storage settings.');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!entryTitle.trim() || !entryText.trim()) {
      setMessage('Add a title and a few thoughts before saving.');
      return;
    }

    if (editingId !== null) {
      const updatedEntries = entries.map((entry) => entry.id === editingId
        ? { ...entry, watchedTitle, title: entryTitle.trim(), text: entryText.trim(), updatedAt: new Date().toISOString() }
        : entry);
      saveEntries(updatedEntries);
      setMessage('Your note has been updated.');
    } else {
      const newEntry = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        watchedTitle,
        title: entryTitle.trim(),
        text: entryText.trim(),
        createdAt: new Date().toISOString(),
      };
      saveEntries([newEntry, ...entries]);
      setMessage('Saved to your diary.');
    }

    setWatchedTitle('');
    setEntryTitle('');
    setEntryText('');
    setEditingId(null);
  }

  function startEditing(entry) {
    setEditingId(entry.id);
    setWatchedTitle(entry.watchedTitle || '');
    setEntryTitle(entry.title);
    setEntryText(entry.text);
    setMessage('You are editing a saved note.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEditing() {
    setEditingId(null);
    setWatchedTitle('');
    setEntryTitle('');
    setEntryText('');
    setMessage('');
  }

  function deleteEntry(id) {
    const confirmed = window.confirm('Delete this diary note?');
    if (!confirmed) return;
    saveEntries(entries.filter((entry) => entry.id !== id));
    if (editingId === id) cancelEditing();
    setMessage('Note deleted.');
  }

  function formatDate(dateValue) {
    return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(dateValue));
  }

  return (
    <main className="page-shell diary-page">
      <section className="page-intro diary-intro">
        <p className="eyebrow">LITTLE THOUGHTS, KEPT HERE</p>
        <h1>My diary<span>.</span></h1>
        <p>Favourite scenes, random thoughts, and the feeling a story left behind.</p>
      </section>

      <div className="diary-layout">
        <section className="diary-form-card">
          <div className="form-card-heading">
            <span className="form-icon">✎</span>
            <div><p className="eyebrow">{editingId !== null ? 'MAKE A CHANGE' : 'A FRESH PAGE'}</p><h2>{editingId !== null ? 'Edit your note' : 'Write a little note'}</h2></div>
          </div>
          <form onSubmit={handleSubmit}>
            <label className="field-label" htmlFor="watched-title">Related to <span>optional</span></label>
            <select id="watched-title" value={watchedTitle} onChange={(event) => setWatchedTitle(event.target.value)}>
              <option value="">Just a general thought</option>
              {items.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
            </select>

            <label className="field-label" htmlFor="entry-title">Note title</label>
            <input id="entry-title" type="text" value={entryTitle} onChange={(event) => setEntryTitle(event.target.value)} placeholder="Give this memory a name..." maxLength={70} required />

            <label className="field-label" htmlFor="entry-text">Your thoughts</label>
            <textarea id="entry-text" value={entryText} onChange={(event) => setEntryText(event.target.value)} placeholder="What did you think? A favourite character, a scene, a feeling..." rows={6} maxLength={1200} required />
            <div className="diary-form-bottom">
              <span>{entryText.length}/1200</span>
              <div className="form-buttons">
                {editingId !== null && <button type="button" className="button button-quiet" onClick={cancelEditing}>Cancel</button>}
                <button type="submit" className="button button-dark">{editingId !== null ? 'Save changes' : 'Save note'} <span>↗</span></button>
              </div>
            </div>
          </form>
          {message && <p className="diary-message" role="status">{message}</p>}
          <p className="privacy-note"><span>♡</span> Your diary stays in this browser on this device.</p>
        </section>

        <section className="diary-entries-section">
          <div className="entries-heading"><div><p className="eyebrow">YOUR LITTLE ARCHIVE</p><h2>Saved notes <span>{entries.length}</span></h2></div><span className="entries-flower">✳</span></div>
          {entries.length === 0 ? (
            <div className="diary-empty">
              <div className="empty-paper"><span>✎</span><i /><i /><i /></div>
              <h3>It's a fresh page.</h3>
              <p>Your notes will show up here. Start with a thought about something you watched recently.</p>
            </div>
          ) : (
            <div className="diary-entries">
              {entries.map((entry) => (
                <article className="diary-entry" key={entry.id}>
                  <div className="entry-topline"><span>{entry.watchedTitle || 'A little thought'}</span><time dateTime={entry.updatedAt || entry.createdAt}>{formatDate(entry.updatedAt || entry.createdAt)}</time></div>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                  <div className="entry-actions">
                    <button type="button" onClick={() => startEditing(entry)}>Edit note</button>
                    <button type="button" onClick={() => deleteEntry(entry.id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Diary;
