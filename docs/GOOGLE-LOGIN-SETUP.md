# Google Login Setup

Google sign-in is **verified server-side** (`src/lib/google.ts`) and works in
two modes. Pick ONE of the paths below — the app auto-detects which one is
configured via `GET /api/v1/auth/config` (`googleEnabled`).

## Path A — Firebase Auth (recommended, full feature set)

1. Create a Firebase project (https://console.firebase.google.com).
2. **Authentication → Sign-in method → Google → Enable.**
3. **Authentication → Settings → Authorized domains** — add your deployment
   domain (e.g. `your-app.vercel.app`, your custom domain) and `localhost`
   for local testing.
4. **Project settings → General → Your apps → Web app** — copy the config.
5. Set these environment variables (Vercel → Project → Settings → Environment
   Variables, plus `.env.local` for local dev):

   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<project>.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=<project-id>
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=<project>.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   ```

   The server also needs to know the project (for token audience checks).
   The cheapest way is the public web config above
   (`NEXT_PUBLIC_FIREBASE_PROJECT_ID` is read server-side too), so Path A
   works with **no service account** in Prisma/PostgreSQL deployments.

6. Redeploy. The login screen's "Continue with Google" button opens the
   Firebase popup; the resulting ID token is verified against Google's
   public `securetoken` certificates (RS256, issuer, audience, expiry,
   email-verified, `sign_in_provider=google.com`).

## Path B — Google Identity Services (GIS One Tap)

When the Firebase web config is NOT set but a plain OAuth **client id** is,
the client falls back to the GIS One Tap flow and the server verifies the
GIS JWT via Google's `tokeninfo` endpoint with audience enforcement
(`src/lib/google.ts` → `verifyTokeninfoJwt`).

1. Google Cloud Console → **APIs & Services → Credentials → Create
   credentials → OAuth client ID → Web application**.
2. Authorized JavaScript origins: your site origin(s) (`https://…`),
   including `http://localhost:3000` for local dev.
3. Set the environment variable:

   ```
   GOOGLE_CLIENT_ID=<the client id>
   ```

4. Redeploy. `googleEnabled` becomes true; clicking "Continue with Google"
   triggers the One Tap account chooser.

> NOTE: only a *client id* is needed here — no client secret. Never put the
> client secret in a web app.

## Verifying it works

- `curl https://<your-domain>/api/v1/auth/config` →
  `{"googleEnabled": true, ...}`
- Open the login page → "Continue with Google" → pick an account → you
  should land in the app as a PATIENT (new accounts) or your existing
  linked account.

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Button shows "not configured yet" | No env vars set | Follow Path A or B |
| `auth/configuration-not-found` | Google provider disabled in Firebase | Enable it (Path A step 2) |
| `auth/unauthorized-domain` | Domain missing from Firebase authorized domains | Path A step 3 |
| One Tap never appears (GIS) | Origin not authorized, or browser blocked third-party state | Check origins; try a normal Chrome window |
| Login succeeds but session lost | Cookie domain/scheme issues | Ensure HTTPS in production; check `SESSION_SECRET` |

Never commit `.env` files; configure secrets in the Vercel dashboard.
