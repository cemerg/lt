# CLAUDE.md

## Project Overview

**LT** is a mobile-first single-page web application with Google Sign-In authentication. It is built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step, no bundler. Files are served as static assets.

## Repository Structure

```
lt/
├── index.html          # Single HTML file with login and welcome pages
├── css/
│   └── styles.css      # All styles; CSS custom properties for theming
├── js/
│   └── app.js          # All application logic (auth, navigation, session)
├── package.json        # npm config (start server, placeholder test script)
└── .gitignore          # Ignores node_modules/, .env, .DS_Store
```

## Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript** — no frameworks or transpilation
- **Google Identity Services (GIS)** — loaded via CDN script tag for OAuth 2.0 sign-in
- **sessionStorage** — client-side session persistence (cleared on browser close)

## Development

### Running locally

```sh
npm start        # Runs `npx serve .` — serves static files on localhost
```

No install step is needed (there are no npm dependencies). Just start the server and open the URL in a browser.

### Google Client ID

The app requires a valid Google OAuth Client ID. Replace the placeholder in `index.html:25`:

```
data-client_id="YOUR_GOOGLE_CLIENT_ID"
```

## Testing & Linting

- **No test framework** is configured. `npm test` is a no-op placeholder.
- **No linter or formatter** is configured (no ESLint, Prettier, etc.).

## Key Code Paths

### Authentication flow (`js/app.js`)

1. `handleGoogleSignIn(response)` — Google callback; decodes JWT, stores user in sessionStorage, shows welcome page.
2. `parseJwt(token)` — Decodes the base64url JWT payload to extract `name`, `email`, `picture`.
3. `showWelcomePage(user)` — Swaps visibility of login/welcome page elements, populates user profile.
4. `handleLogout()` — Clears sessionStorage, swaps back to login page.
5. `DOMContentLoaded` listener — Wires logout button; restores session from sessionStorage if present.

### Styling (`css/styles.css`)

- CSS custom properties defined on `:root` (colors, shadows, border-radius).
- Mobile-first responsive design with breakpoints at 480px (up) and 359px (down).
- Page visibility toggled via `.hidden` class (`display: none`).

### HTML (`index.html`)

- Two top-level `<div class="page">` sections: `#login-page` and `#welcome-page`.
- Google Sign-In button rendered via GIS data attributes.
- Feature cards on the welcome page are static placeholders (Dashboard, Notes, Settings, Profile).

## Conventions

- No build or compilation step — edit files and reload.
- All JavaScript is in a single file (`js/app.js`) using function declarations (no modules).
- CSS uses custom properties for consistent theming; follow the existing variable names in `:root`.
- The app targets mobile viewports; use `dvh` units alongside `vh` for viewport height.
- Keep the project minimal — avoid adding bundlers, frameworks, or unnecessary dependencies.
