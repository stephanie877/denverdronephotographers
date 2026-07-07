# Denver Drone Photographers

Next.js 15 site for [denverdronephotographers.com](https://denverdronephotographers.com).

## Local dev

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Environment variables

Set these in Vercel (Project → Settings → Environment Variables):

| Var                    | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| `NEXT_PUBLIC_CAL_LINK` | Cal.com username/event slug for booking embed |
| `RESEND_API_KEY`       | Resend API key for the contact form           |
| `LEAD_TO_EMAIL`        | Where lead-form submissions are sent          |
| `LEAD_FROM_EMAIL`      | Verified sender for Resend (default: leads@denverdronephotographers.com) |

Until `NEXT_PUBLIC_CAL_LINK` is set, `/book` shows a placeholder card next to
the fallback contact form.

Until `RESEND_API_KEY` and `LEAD_TO_EMAIL` are set, form submissions are
logged server-side and the user is still redirected to the thanks page.

## Deployment

Auto-deploys to Vercel on push to `main`.

## Structure

- `src/app` — App Router pages
- `src/components` — shared UI
- `src/lib/posts.ts` — blog content (inline until we add MDX)
- `src/app/api/lead/route.ts` — contact form handler
