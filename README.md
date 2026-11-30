# CampaignPilot AI v1.0
A universal AI campaign planner for businesses, agencies and marketing teams. New hackathon MVP; MIIGO is only a prefilled illustrative example.

## Run locally (Mac / Windows / Linux)
1. Install Node.js 20 or newer: https://nodejs.org/ (no npm dependencies required).
2. Create a Gemini API key in https://aistudio.google.com/apikey. Do not send it in chat or commit it to Git.
3. Extract the ZIP. On Mac run `./run.command` in Terminal (if required: `chmod +x run.command`); on Windows double-click `run.bat`. Paste the key into the hidden prompt. Alternatively copy `.env.example` to `.env`, set `GEMINI_API_KEY`, and run `npm start` from the extracted folder.
4. Open http://localhost:8080. Click Load demo, Generate campaign plan. Try a different business as well. The Gemini model is configurable using GEMINI_MODEL; default gemini-2.5-flash. If your project lacks access, select an available compatible model from AI Studio.

## Public deployment (required for hackathon)
Localhost is not a public URL. Use a hosting account with a Node/Docker web service, e.g. Google Cloud Run. The included Dockerfile works with PORT=8080. Configure GEMINI_API_KEY as a server-side secret and GEMINI_MODEL as needed, allow public access, and deploy. Cloud Run may require a billing-enabled project and charges may apply. Official guide: https://docs.cloud.google.com/run/docs/quickstarts/build-and-deploy/deploy-nodejs-service . If using gcloud, after configuring your project, required services, Secret Manager secret `gemini-api-key` and runtime service account access, run `gcloud run deploy campaignpilot --source . --region asia-south1 --allow-unauthenticated --set-secrets GEMINI_API_KEY=gemini-api-key:latest --max-instances 1`. Do not upload .env. Test the returned HTTPS URL in a private browser window and actually generate a plan. Set API quota/budget controls before making it public; the MVP has an in-memory per-IP rate limit and concurrency cap, not robust production abuse protection. Remove public access when judging is complete if desired.

## Features
- Universal B2B/B2C campaign input, countries, budget/currency, duration and language.
- Actual Gemini REST integration, structured JSON response and server validation. No automatic fallback to invented AI output.
- Audience, channels, exact currency-rounded allocation, themes, content calendar, SEO/AEO/GEO, KPIs, assumptions and checklist.
- Inline editable report text, clipboard, CSV calendar (including edits), browser Print / Save as PDF. Budget numbers are deliberately read-only to preserve totals. Regenerate by changing the brief and pressing Generate again. No persistent storage; export before refreshing. For campaigns longer than 30 days, representative calendar entries span the duration.
- No actual website crawling, market-data verification, automated publishing or guaranteed results. Output language applies to generated content, not UI labels.

## Verification
`npm test` runs five automated backend tests, including mocked Gemini responses. The real provider, public deployment and Mac/Windows launchers require user-side verification. Browser automation was blocked by the environment during initial testing; see TEST_RESULTS.txt. No real customer information is needed for a demo.

## Submission
See HACKATHON.md. Confirm Campaign Planner appears on the official list before submitting. Never claim an untested live URL or a simulated output is a real AI result.
