# Band Manager: Concert Repertoire Planner

A React + TypeScript app that helps musicians manage the pieces they can play and build concert programs from them.

> **Status:** work in progress. Phase 1 (MVP) is being built.

https://www.dropbox.com/scl/fi/n6qrq6j2qwkep2inn819k/MVP-screenshot.png?rlkey=nj11wb7c83wmhisowlusvqszu&dl=0


---

## The problem

Musicians often keep their repertoire in notes apps or spreadsheets and put concert programs together by hand: copying titles, checking keys, rearranging the order and adding up the running time themselves.

## The goal

One place to:

1. **Keep a library** of every piece you or your band can play (title, key, and later composer, duration, style and practice status).
2. **Build concert programs** by picking pieces from the library, putting them in order and seeing the total length at a glance.
3. Later, **share programs and coordinate the band**: rehearsals, notes and multiple concerts.

**Target user:** a solo musician or a small ensemble planning gigs.

---

## What works so far

| Feature | Status |
| --- | --- |
| Add a song (title + key signature) through a controlled form | ✅ |
| Check the form: empty or whitespace-only fields show an inline error message | ✅ |
| Song Library table listing all added songs | ✅ |
| Delete a song from the library | ✅ |
| Add a song from the library to the playlist (program) | ✅ |
| Remove a song from the playlist | ✅ |
| "No songs added yet" message when a list is empty | ✅ |
| Unique ids for every entry (`uuid`) | ✅ |
| Sidebar navigation layout (Library, Playlists, Calendar, Notes, Account) | ✅ visual only |
| Base styling with CSS Modules and CSS custom properties (design tokens) | ✅ |
| Reorder songs in the playlist (↑ / ↓) | ⏳ next |
| Total program duration / stats | ⏳ next |

### What this project practises

- **Controlled inputs**: a single form-state object updated through a `handleChange(field, value)` function with computed keys and functional updates.
- **Lifting state up**: the library and playlist state live in a shared parent (`InputLibraryDisplay`) and are passed down as props and callbacks.
- **Immutable updates**: spread for adding, `filter` for removing.
- **Conditional rendering** for empty states and validation messages.
- **Rendering lists** with `map` and stable `key`s.
- **TypeScript**: shared types (`FormValues`, `ListFormat`, `MessageData`, …) in `src/types`, `satisfies` for typed constant maps, typed event handlers.
- **CSS Modules** with native CSS nesting and accessible `:focus-visible` outlines.

---

## Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- CSS Modules
- [uuid](https://www.npmjs.com/package/uuid)
- ESLint

No backend yet: all data lives in React state and resets when the page reloads.

---

## Getting started

```bash
cd "Concert repertoire list creator"
npm install
npm run dev
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## Project structure

```
Concert repertoire list creator/
├── public/images/            # SVG icons (add, delete, done, logo)
└── src/
    ├── App.tsx               # Page layout: sidebar + main area
    ├── types/types.tsx       # Shared TypeScript types
    ├── styles/               # Global form styles
    └── components/layout/
        ├── sideNav/          # Sidebar with logo and navigation
        └── main/input-library-display/
            ├── InputLibraryDisplay.tsx   # Owns library + playlist state
            ├── input area/               # Add-song form with input checks
            ├── song library/             # Library table (add to playlist, delete)
            └── Playlist/                 # Playlist table (remove)
```

---

## Roadmap

Each phase gets finished, committed and deployed before the next one starts.

### Phase 1: MVP (`useState` only) 🔧 *in progress*
- [x] Add and delete pieces in the library
- [x] Add pieces to the program and remove them
- [ ] Reorder pieces in the program
- [ ] Program stats (total duration once a `minutes` field exists)
- [ ] Program stores piece ids instead of copies
- [ ] Screenshot + deploy

### Phase 2: Full single-user app
- Several concerts / playlists
- Piece status (ready / needs practice)
- Search, filter and sort
- Saving to `localStorage`
- Printable program view
- Routing between the sidebar sections
- Deploy to Vercel or Netlify

### Phase 3: Real product
- Backend with Supabase (Postgres, Auth, row-level security)
- Share a program by link
- Ensembles with multiple members
- Rehearsal scheduling (Calendar section)

---

## Known limitations

- Data is not saved yet; refreshing the page clears everything.
- Delete matches songs by title + key instead of by id.
- Adding a song to the playlist creates a copy rather than a reference to the library entry.
- The sidebar navigation is visual only; there's no routing yet.

These are planned fixes on the roadmap above.
