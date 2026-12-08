# Owner dashboard (`/studio`)

The owner signs in with one password and changes photos, videos, names, numbers and texts
from a phone. There is one account only; the college has no login.

## On this computer

`npm run build`, then `npm run preview -- --host 0.0.0.0`, and open `/studio`.
The test password is in `.dev.vars`; uploads are stored in `.local-data/`.
Both are ignored by git. Nothing here reaches the live website.

## Going live on Cloudflare Pages

Not yet tried on a real Cloudflare account.

1. Create the Pages project from the GitHub repository. Build command `npm run build`, output folder `dist`.
2. Create an R2 bucket and bind it to the project with the variable name `MEDIA`.
3. Add two **secrets** to the project: `ADMIN_PASSWORD` (long, used nowhere else) and
   `SESSION_SECRET` (32 or more random characters).
4. Deploy again, open `/studio` on the new address and sign in.

Changing `ADMIN_PASSWORD` signs out every device. Five wrong passwords lock that
network for 15 minutes.

## Videos

MP4 (H.264), 720p or 1080p. For the home page: sideways 16:9, under about 40 MB.

## What the dashboard does not change

Browser-tab titles, the Google description and the link-share picture are still in the code
(`index.html`, `RouteMetadata.jsx`, `public/og.png`).
