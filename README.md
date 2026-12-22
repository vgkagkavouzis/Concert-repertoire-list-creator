# Band Manager

A React + TypeScript app for bands: keep a library of the songs you play, build playlists from it, and use those playlists for concerts and rehearsals.

> **Status:** work in progress. You can keep a song library, build playlists from it and save several of them, with state managed by `useReducer` and shared through `useContext`, so it survives switching sections. Next step: editing and deleting saved playlists.

<<<<<<< HEAD
=======

>>>>>>> main
## Screenshot

Here's what the app looks like at the moment (MVP version):

[![View the screenshot](https://img.shields.io/badge/View_screenshot-Dropbox-0061FF?logo=dropbox&logoColor=white)](https://www.dropbox.com/scl/fi/n6qrq6j2qwkep2inn819k/MVP-screenshot.png?rlkey=nj11wb7c83wmhisowlusvqszu&st=yc8iu0rb&dl=0)

---

## The problem

Bands often keep their songs, setlists and rehearsal dates scattered across notes apps, chats and spreadsheets. Setlists get rebuilt for every gig, finding a rehearsal time that suits everyone takes endless messages, and nobody is sure which information is the latest. Band Manager aims to bring it all together: one song library for playlists and concerts, and one shared calendar, so everyone always sees the same plan.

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
| **Playlists** | Build a playlist by picking songs from the library. When it's finished, use **Create a concert playlist** to send it to a concert, or send it to a rehearsal. |
| **Concerts** | The end result: a saved playlist plus concert info (date, venue, band), organised by band and date. A concert keeps its own copy of the setlist, so later library changes don't affect it, and it can still be edited. |
| **Rehearsals** | A playlist plus rehearsal info: band, place and purpose (preparing a concert, or growing the repertoire). |
| **Calendar** | Shows concerts and rehearsals by date, and helps band members find a common time slot to meet. Later, with multiple users, it may link to Google Calendar. |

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
| Unique id for every song (`crypto.randomUUID()`), delete by id | ✅ |
| Playlist stores library song **ids** (single source of truth), not copies | ✅ |
| Deleting a library song also removes it from the playlist being built (saved playlists keep it) | ✅ |
| No duplicates: the form rejects a song with the same title + key, and a song can only be in the playlist once | ✅ |
| Library and playlist state in one typed reducer (`useReducer`) | ✅ |
| Sidebar that switches between sections, including Concerts | ✅ (Library and Playlists are built; the others show "Under construction") |
| Base styling with CSS Modules and CSS custom properties | ✅ |
| Song state that survives switching sections (`useContext`) | ✅ |
| Save several playlists and see them in the Playlists section | ✅ |
| Default playlist name, with automatic numbering for duplicates ("My playlist (1)") | ✅ |
| Save is disabled until the playlist has a song and a name, with an inline message for an empty name | ✅ |
| The playlist being built resets after saving | ✅ |
| Edit and delete saved playlists | ⏳ planned |

---

## What this project practises

- **Controlled inputs:** one form-state object updated by `handleChange(field, value)`, using computed keys and functional updates.
- **`useReducer`:** all library and playlist updates live in one pure reducer (`src/store/songs/songsReducer.ts`). Components describe *what happened* with `dispatch({ type, payload })`.
- **Discriminated unions:** a typed `SongsAction` union, so TypeScript checks every action name and payload and narrows the payload in each `case`.
- **`useContext` + Provider:** `SongsProvider` owns the reducer above all sections, and a custom hook (`useSongs`) gives components typed access to it.
- **Reusable components:** the Library section reads the context, and the tables get data and callbacks through props, so they can be reused elsewhere. The add-song form and the playlist name share one `Input` component (label, input and error message).
- **Immutable updates:** spread to add, `filter` to remove, `...state` to keep unchanged parts.
- **Derived values:** empty-list checks are computed where they're used, not stored in state.
- **Single source of truth:** song data lives only in the library. The playlist stores ids and looks songs up with `find`.
- **Type narrowing:** handling `find` returning `undefined` with an early `return null`.
- **Conditional rendering** for empty states and validation messages.
- **Rendering lists** with `map` and `key`s.
- **TypeScript:** shared types in `src/types`, `satisfies` for typed constant maps, typed event handlers.
- **CSS Modules** with native CSS nesting and accessible `:focus-visible` outlines.

---

## Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- CSS Modules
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
├── public/images/                 # SVG icons (add, check, delete, done, pen, logo)
└── src/
    ├── main.tsx                   # Entry point
    ├── App.tsx                    # Layout: sidebar + active section, wrapped in SongsProvider
    ├── types/
    │   ├── types.ts               # Shared TypeScript types (Song, SongsState, SongsAction…)
    │   └── const variables.tsx    # Sidebar sections → what each one shows
    ├── store/songs/
    │   ├── songsReducer.ts        # Reducer + initial state for library and playlist
    │   ├── songsContext.ts        # Context + useSongs hook
    │   └── songsProvider.tsx      # Provider: owns the state, shares it with the app
    ├── components/UI/
    │   ├── buttons/               # CtaButton: reusable button
    │   ├── input/                 # Input: label + input + error message
    │   └── messages/              # Message component and all message texts
    └── components/layout/
        ├── main/createPlaylist.tsx    # Placeholder, not used yet
        └── sideNav/
            ├── sideNav.tsx            # Sidebar with logo and section buttons
            └── sidenav components/input-library-display/
                ├── InputLibraryDisplay.tsx   # Library section; reads the context, passes data + callbacks down
                ├── input area/               # Add-song form with validation
                ├── song library/             # Library table (add to playlist, delete)
                ├── CurrentPlaylist/          # The playlist being built (name, remove songs, save)
                └── PlaylistsDisplayArea/     # Playlists section: table of saved playlists
```

---

## Roadmap

Each phase is finished and committed before the next one starts.

### Phase 1: MVP with `useState` ✅ mostly done
- [x] Add and delete songs in the library
- [x] Add songs to a playlist and remove them
- [x] Sidebar that switches sections

### Phase 2: State refactor ✅ done
- [x] Move library and playlist state into `useReducer`
- [x] Share it through `useContext`, so it survives switching sections
- [x] Reference songs by id (delete by id, playlist points to library songs)
- [x] Deleting a library song also removes it from the playlist
- [x] Ask for confirmation before deleting a song that is in the playlist
- [x] No duplicate songs in the library or playlist

### Phase 3: Playlists, concerts and rehearsals 🔧 *in progress*
- [x] Save several named playlists
- [ ] Edit and delete saved playlists
- [ ] Reorder songs in a playlist
- [ ] "Create a concert playlist": copy a playlist into Concerts, where it stays editable
- [ ] Concerts: playlist + date, venue, band
- [ ] Browse saved concerts by band and date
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

- Data isn't saved, so refreshing the page clears everything.
- Saved playlists can't be edited or deleted yet.
- A song deleted from the library still counts in saved playlists, but its title and key are lost.
