# APEX Landscaping & Construction website

Live at https://www.apexlandscapingconstruction.com, hosted on Vercel.

## Making changes

- Pushing to `main` deploys the live site automatically (about a minute).
- Check changes on your own computer first (see below). Work on another branch if you aren't ready for them to go live, then merge to `main`.

## Run it locally

Needs Node 18 or newer.

```sh
npm ci
npm run dev
```

Then open http://localhost:8080.

## Where things are

- Page sections: `src/components/` (Hero, Services, Gallery, About, Testimonials, Contact, Footer)
- Photos: most are linked from imgur in `src/components/Hero.tsx` and `src/components/Gallery.tsx`. New photos can go in `public/` and be referenced as `/your-photo.jpg`.
- Page title and description (what Google shows): `index.html`

## Contact form

The form in `src/components/contact/ContactForm.tsx` posts to an automation run by SSS-AI that emails each lead to apexlandscapingconstruction@gmail.com and saves it to a Google Sheet. Don't change the webhook URL or the field names (name, email, phone, service, message) without checking with SSS-AI first, or leads will stop arriving.
