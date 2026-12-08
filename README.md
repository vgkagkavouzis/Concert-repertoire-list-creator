# Band Manager

A React + TypeScript app for bands: keep a library of the songs you play, build playlists from it, and use those playlists for concerts and rehearsals.

> **Status:** work in progress. The song library and a single playlist work. Next step: moving the app's state to `useReducer` + `useContext`.

<!-- TODO: add a screenshot to the repo (e.g. docs/screenshot.png) and uncomment the line below -->
https://www.dropbox.com/scl/fi/n6qrq6j2qwkep2inn819k/MVP-screenshot.png?rlkey=nj11wb7c83wmhisowlusvqszu&st=yc8iu0rb&dl=0
---

## The problem

Bands often keep their repertoire in notes apps, chats or spreadsheets. Setlists for gigs and rehearsals get rebuilt by hand every time, and nobody is sure which version is the latest.

## How it works

Everything starts from the song library and flows down:

```
Library ──► Playlists ──► Concerts
                     └──► Rehearsals
                               │
              Calendar ◄───────┘ (and concerts)
```

| Section | What you do there |
| --- | --- |
| **Library** | Add the songs your band plays (title and key). |
| **Playlists** | Build a playlist by picking songs from the library. When it's finished, save it and send it to a concert or a rehearsal. |
| **Concerts** | A playlist plus concert info: date, venue and band. |
| **Rehearsals** | A playlist plus rehearsal info: band, place and purpose (preparing a concert, or growing the repertoire). |
| **Calendar** | Shows concerts and rehearsals by date. Later, with multiple users, it becomes a meetup scheduler, possibly linked to Google Calendar. |

**Target user:** a small band or ensemble, and any of its members who plan gigs and rehearsals.

---

## What works so far

| Feature | Status |
| --- | --- |
| Add a song (title + key) through a controlled form | ✅ |
| Inline error message for empty or whitespace-only fields | ✅ |
| Song Library table, with delete | ✅ |
| Add a song from the library to the playlist, remove it again | ✅ |
| "No songs added yet" message for empty lists | ✅ |
| Unique ids for every entry (`uuid`) | ✅ |
| Sidebar that switches between sections | ✅ (only Library is built; the others show "Under construction") |
| Base styling with CSS Modules and CSS custom properties | ✅ |
| Song state that survives switching sections | ⏳ next (`useReducer` + `useContext`) |
| Several saved playlists | ⏳ planned |

---

## What this project practises

- **Controlled inputs:** one form-state object updated by `handleChange(field, value)`, using computed keys and functional updates.
- **Lifting state up:** library and playlist state live in a parent component and reach the tables through props and callbacks.
- **Immutable updates:** spread to add, `filter` to remove.
- **Conditional rendering** for empty states and validation messages.
- **Rendering lists** with `map` and `key`s.
- **TypeScript:** shared types in `src/types`, `satisfies` for typed constant maps, typed event handlers.
- **CSS Modules** with native CSS nesting and accessible `:focus-visible` outlines.
- *Coming next:* **`useReducer` + `useContext`** for app-wide state.

---

## Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- CSS Modules
- [uuid](https://www.npmjs.com/package/uuid)
- ESLint

No backend yet: all data lives in React state.

---

## Getting started

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## Project structure

```
├── public/images/                 # SVG icons (add, delete, done, logo)
└── src/
    ├── main.tsx                   # Entry point
    ├── App.tsx                    # Layout: sidebar + active section
    ├── types/
    │   ├── types.tsx              # Shared TypeScript types
    │   └── const variables.tsx    # Sidebar sections → what each one shows
    ├── store/                     # (empty) future reducer + context
    └── components/layout/
        ├── main/createPlaylist.tsx    # Placeholder, not used yet
        └── sideNav/
            ├── sideNav.tsx            # Sidebar with logo and section buttons
            └── sidenav components/input-library-display/
                ├── InputLibraryDisplay.tsx   # Library section; owns library + playlist state
                ├── input area/               # Add-song form with validation
                ├── song library/             # Library table (add to playlist, delete)
                └── Playlist/                 # Playlist table (remove)
```

---

## Roadmap

Each phase is finished and committed before the next one starts.

### Phase 1: MVP with `useState` ✅ mostly done
- [x] Add and delete songs in the library
- [x] Add songs to a playlist and remove them
- [x] Sidebar that switches sections

### Phase 2: State refactor 🔧 *next*
- [ ] Move library and playlist state into `useReducer`
- [ ] Share it through `useContext`, so it survives switching sections
- [ ] Reference songs by id (delete by id, playlist points to library songs)

### Phase 3: Playlists, concerts and rehearsals
- [ ] Several named playlists, saved and editable
- [ ] Reorder songs in a playlist
- [ ] Concerts: playlist + date, venue, band
- [ ] Rehearsals: playlist + band, place, purpose
- [ ] Save data in `localStorage`
- [ ] Deploy (Vercel or Netlify)

### Phase 4: Calendar and multiple users
- [ ] Calendar view of concerts and rehearsals
- [ ] Backend and user accounts
- [ ] Bands with multiple members
- [ ] Meetup scheduler, possibly with Google Calendar

---

## Known limitations

- **Switching sections clears all songs.** The state lives inside the Library section, which unmounts when you leave it. This is fixed in Phase 2.
- Data isn't saved, so refreshing the page clears everything.
- Delete matches songs by title + key instead of by id.
- Adding a song to the playlist creates a copy, not a reference to the library entry.
- Only one playlist exists so far.
