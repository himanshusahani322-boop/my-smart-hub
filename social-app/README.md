# Social App (Scaffold)

This is a starter scaffold for a social community web app built with Next.js, Tailwind CSS, TypeScript and Supabase (free tier). It provides a minimal auth flow and project structure to continue implementing the full feature set.

Requirements
- Node.js 18+ and npm
- A Supabase project (free tier)

Setup (local)

1. Create a Supabase project at https://app.supabase.com (free tier).
2. In the project settings obtain the `anon` public key and the project URL.
3. Copy `.env.local.example` to `.env.local` and set the values.

4. Install dependencies and run:

```bash
cd social-app
npm install
npm run dev
```

5. Open http://localhost:3000

Notes
- This scaffold uses Supabase Auth for email/password signup and login. Configure the Supabase project's Email settings to send verification/reset emails (free SMTP or external provider).
- Finish implementing database schemas (posts, profiles, messages) in Supabase and the UI components.

Next recommended steps
- Implement profile pages, media uploads (Supabase Storage), and feed APIs.
- Add real-time features using Supabase Realtime or a Socket server.
