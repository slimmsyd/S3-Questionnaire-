# Deploy — S3 Questionnaire → Notion (Vercel)

The site is a static `index.html` plus one serverless function at `api/submit.js`.
On submit, the browser POSTs the answers to `/api/submit`, which writes a row to the
**S3 Questionnaires** Notion database and returns an auto-incremented `Response ID`.

```
Browser (index.html)  →  /api/submit  (Vercel function, holds the secret)  →  Notion API
```

## One-time setup

### 1. Create a Notion integration (gives the function a token)
1. Go to **notion.so/profile/integrations** → **New integration**.
2. Type: **Internal**. Name it e.g. `S3 Questionnaire Intake`.
3. Capabilities: **Insert content** + **Read content** are enough.
4. Copy the **Internal Integration Secret** (starts with `ntn_…`). This is your `NOTION_TOKEN`.

### 2. Share the database with the integration  ← people forget this one
1. Open the **S3 Questionnaires** database in Notion:
   https://app.notion.com/p/191dbff4668c4124ab6c8f8201618b93
2. Top-right **⋯** menu → **Connections** → **Connect to** → pick your integration.
   Without this, the function gets a 404/permission error from Notion.

### 3. Deploy to Vercel
From this folder (`design_handoff_questionnaire/`):

```bash
npx vercel          # first run links/creates the project
npx vercel --prod   # deploy to production
```

(Or push the folder to GitHub and import it at vercel.com — it auto-detects the static
site and the `api/` function, no config needed.)

### 4. Add the token as an environment variable
Vercel dashboard → your project → **Settings → Environment Variables**:

| Name | Value | Notes |
|------|-------|-------|
| `NOTION_TOKEN` | `ntn_…` (from step 1) | **required** |
| `NOTION_DATABASE_ID` | `191dbff4-668c-4124-ab6c-8f8201618b93` | optional — already the default in code |

Then **redeploy** (`npx vercel --prod`) so the new env var is picked up.

## Test it
- Open the deployed URL, fill out the form, hit **SUBMIT**.
- A new row appears in **S3 Questionnaires**, and the thank-you screen shows `RESPONSE № SE-0001`.
- If submit fails, the form keeps the user's answers and shows a retry hint — check the
  Vercel function logs (Deployments → the deployment → Functions) for the Notion error.

### Local test (optional)
`npx vercel dev` runs the static site **and** the function together on `localhost:3000`
(plain `python -m http.server` won't — it can't run `/api/submit`). Set `NOTION_TOKEN`
in a local `.env` for `vercel dev`, or just test against the deployed prod URL.

## Notes
- The function has **no npm dependencies** (uses built-in `fetch`), so there's nothing to
  install and no `package.json` needed.
- `Response ID` is assigned by Notion automatically; the function reads it back from the
  create response. Nothing to maintain.
- To add downstream steps later (Slack ping, welcome email), add them inside `api/submit.js`
  after the Notion write, or switch to the n8n flow — the form doesn't care what's behind
  `/api/submit`.
