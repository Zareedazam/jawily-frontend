<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

- This is a single Next.js 16 (App Router, Turbopack) static brand site — no backend, database, or external services. Standard scripts are in `package.json`: `npm run dev`, `npm run build`, `npm start`, `npm run lint`. Setup/run details are in `README.md`.
- `npm run lint` currently reports one pre-existing error in `src/components/Navbar.tsx` (`react-hooks/set-state-in-effect`, `setOpen(false)` inside a `useEffect`). This is unrelated to environment setup — lint exits non-zero because of it. Don't treat a failing `npm run lint` as a broken environment.
- The primary interactive feature is the client-side email "Launch List" signup on the homepage (and the contact form on `/contact`). Both are purely client-side (`useState`) with no network calls, so submitting just swaps in a thank-you message.
