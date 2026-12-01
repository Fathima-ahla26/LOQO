# LOQO feature integration guide

## Frontend API URL
Create `client/.env`:
`VITE_API_URL=http://localhost:5000/api`
Restart Vite after editing environment files. Never put MongoDB credentials in VITE variables.

## Replace existing quotation form
Import `QuotationForm` in your existing `client/src/App.tsx` and render `<QuotationForm />` where your current quotation form is. Keep the existing page sections and styling outside that form.

## Add contact API
In `server/src/app.ts` add imports:
`import contactRouter from "./routes/contact.routes";`
Register before not-found middleware:
`app.use("/api/contact", contactRouter);`

## Add contact form
Import `ContactForm` into your existing App and render `<ContactForm />` inside your Contact section.

## Portfolio pages
The `client/src/data/projects.ts` file provides honest concept projects. Label them as concepts in your UI until you have completed client work. To create real detail URLs, install `react-router-dom`, wrap the app in `BrowserRouter`, and add a route `/projects/:slug` that renders a page which finds the project by `useParams()` and displays its summary/features. Link cards to `/projects/${project.slug}`.

## SEO
In `client/index.html` head, add and replace placeholders:
`<meta name="description" content="LOQO builds responsive websites and practical software solutions for businesses." />`
`<meta property="og:title" content="LOQO | Websites & Custom Software" />`
`<meta property="og:description" content="Turn business ideas into useful digital products." />`
`<meta property="og:type" content="website" />`
`<meta property="og:url" content="https://YOUR-REAL-DOMAIN/" />`
`<meta property="og:image" content="https://YOUR-REAL-DOMAIN/social-preview.jpg" />`
`<meta name="twitter:card" content="summary_large_image" />`
Also set a meaningful `<title>LOQO | Websites & Custom Software</title>`. Replace domain/image before launch.

## Policies
The policy pages are starter wording, not legal advice. Fill in real contact details and date, and ensure the statements match actual data handling before publishing.

## Email notifications
Next backend enhancement: add SMTP provider credentials only in server environment variables, then send a notification after a quotation/contact document is saved. Do not put SMTP credentials in frontend variables. We should configure the mail provider and verify sender/domain before enabling production email.

## Testing checklist
- GET `http://localhost:5000/api/health` in browser.
- Use PowerShell `Invoke-RestMethod` for POST API tests.
- Submit a valid quotation from the website; confirm document in Atlas.
- Submit invalid email and short project details; confirm API returns 400.
- Double-click submit; button should remain disabled during request.
- Stop backend and submit; frontend should show an error.
- Repeat for contact form after adding contact route.
