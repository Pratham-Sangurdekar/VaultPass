# VaultPass

Student-first password manager and security learning hub. Store, generate, and audit credentials securely while learning best practices through interactive quizzes and mini-games.

Maintained by: Pratham Sangurdekar

## Features

- Zero-knowledge password vault (client-side encryption)
- AES-256 encryption utilities and strong password generator
- Educational modules: quizzes, security game hub, security features overview
- Supabase authentication and storage integration
- Responsive UI built with shadcn/ui and Tailwind CSS
- Smooth animations with Framer Motion

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui (Radix UI primitives)
- Framer Motion, TanStack Query
- Supabase (Auth, DB)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase project (URL and anon key)

### Environment Variables

Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Installation

```sh
npm install
npm run dev
```

Vite will start the dev server and print a local URL.

## Project Scripts

- `npm run dev` – Start the development server
- `npm run build` – Production build
- `npm run preview` – Preview the production build locally
- `npm run lint` – Run ESLint

## Project Structure (high level)

```
src/
	components/         # UI components (shadcn/ui, app-specific)
	context/            # Auth and theme providers
	hooks/              # Reusable hooks
	integrations/       # Supabase client and types
	lib/                # Utilities (password utils, helpers)
	pages/              # Route pages (Landing, Vault, Security, etc.)
	main.tsx            # App entry
```

Key pages:

- `pages/LandingPage.tsx` – Marketing and CTA
- `pages/Vault.tsx` – Password vault
- `pages/Generator.tsx` – Password generator
- `pages/Security.tsx` – Security learning modules
- `pages/Dashboard.tsx`, `pages/Profile.tsx` – App areas

## Deployment

Any static hosting that supports Vite builds works (e.g., GitHub Pages, Netlify, Vercel). Build and deploy the `dist/` folder.

```sh
npm run build
# deploy ./dist to your hosting provider
```

## Acknowledgements

- UI components from shadcn/ui (Radix UI)
- Icons by lucide-react
- Charts via recharts

## License

MIT © Pratham Sangurdekar
