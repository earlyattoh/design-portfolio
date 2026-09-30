# Spotify playlist picker

A small local tool for choosing which Spotify playlists appear on the portfolio,
putting them in order, and writing a subtitle and a short story for each. It
writes `content/playlists.json`.

Python 3 standard library only. Nothing to install.

## Run it

From the repo root:

```
python3 tools/spotify-picker/serve.py
```

It starts on http://127.0.0.1:8765 and opens the browser. Ctrl+C stops it.
Add `--no-open` to skip opening the browser.

## Quick option: paste links (no setup)

1. In Spotify, open a playlist, then Share > Copy link to playlist.
2. Paste one or more links into "Paste playlist links" and press Add playlists.
3. Title, cover, owner and track count come from Spotify's public pages. Only
   public playlists work this way.

You can also keep a list in `content/playlists.md`, one link per line, with an
optional subtitle and description after pipes:

```
https://open.spotify.com/playlist/... | 2024 · Leaving Lagos | A few sentences on where it came from.
```

The tool reads that file on start and features any link it hasn't seen before.

## Full list: connect Spotify (one-time setup)

This loads every playlist in your library, private ones included.

1. Go to https://developer.spotify.com/dashboard and log in.
2. Create app. Any name and description. Redirect URI:
   `http://127.0.0.1:8765/callback` (exactly this). Tick Web API. Save.
3. Open the app's settings and copy the Client ID.
4. Paste it into "Connect Spotify" in the tool and press Connect Spotify.
   The tool remembers the Client ID in the browser.

It uses Authorization Code with PKCE, so there's no client secret to store.
Scopes: `playlist-read-private`, `playlist-read-collaborative`. The login token
lives in the browser tab's session storage only. Playlists you own show first;
tick "Show followed" to see the rest.

## Picking and annotating

- Tick a cover to feature it. Featured playlists appear in the left column.
- Reorder by dragging the handle, with the up and down buttons, or by focusing
  the handle and pressing the arrow keys.
- Fill in Subtitle, Mood, Year and Description. Pick one "Home" playlist for
  the home page.
- Everything autosaves in the browser. Press Save (or Cmd+S) to write
  `content/playlists.json`. Copy JSON puts the same export on the clipboard.

Each item in `content/playlists.json`:

```
{ "id", "title", "subtitle", "description", "mood", "year", "url",
  "platform": "Spotify", "cover", "featuredHome", "order" }
```

`cover` is the largest image Spotify offers, 640px when available.

## Into Framer

The orchestrator syncs `content/playlists.json` into the Framer "Playlists" CMS
collection. This tool never touches Framer. Field mapping:

| CMS field | From |
|-----------|------|
| Title     | `title` |
| Slug      | derived from `title` |
| Cover     | `cover` |
| Platform  | `platform` |
| Link      | `url` |
| Date      | `year` |
| Subtitle  | `subtitle` |
| Mood      | `mood` |
| Story     | `description` |
| Featured  | `featuredHome` |
| Order     | `order` |
