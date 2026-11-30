# Strong Tower of Zion

## Local development

Install dependencies and start the Next.js development server:

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.

## Deploy to Cloudflare Workers

This project uses the OpenNext Cloudflare adapter to run the Next.js app on Workers.
Next.js Cache Components and partial prefetching are disabled because they caused
the current Workers runtime preview to hang.

1. Sign in to Cloudflare from this project:

   ```bash
   npx wrangler login
   ```

2. Preview the production build locally:

   ```bash
   npm run preview
   ```

3. Deploy to your Cloudflare account:

   ```bash
   npm run deploy
   ```

Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in
Cloudflare Workers **Settings → Variables and Secrets**. They must also be
available to the build. Do not commit `.env.local` or `.dev.vars`.
