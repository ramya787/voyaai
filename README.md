<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# VoyaAI

A travel planning app built with React, Vite, Supabase, and Express.

## Run locally

1. Install dependencies:
   `npm install`
2. Copy [.env.example](.env.example) to `.env.local` and fill in your values.
3. Start the app:
   `npm run dev`

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to the `main` branch.
2. In GitHub, open Settings → Pages.
3. Select GitHub Actions as the deployment source.
4. Add the following repository secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `GEMINI_API_KEY`
5. Push to `main` and the workflow in [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) will publish the site.

## Supabase email verification fix

If signup says “Email not confirmed”, go to your Supabase dashboard:

1. Authentication → Providers → Email
2. Turn off Confirm email for local testing, or keep it on for production
3. Add your app URL under Authentication → URL Configuration
   - Local: `http://localhost:3000`
   - Production: `https://your-github-username.github.io/your-repo-name/`
4. Add the redirect URL pattern for your app
5. For production, configure a real SMTP provider because Supabase’s built-in free sender is often unreliable
