# Frontend Application

Built with **React 19** and **Vite**, configured to interface with the Flask backend.

## Development

```bash
bun install
bun run dev
```

Runs the development server at `http://localhost:5173`. API requests to `/api` are automatically proxied to `http://localhost:5000`.

## Production Build

```bash
bun run build
```

Builds the application for production to the `dist` folder.
