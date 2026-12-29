# Fauzan Zahtiyar

Personal portfolio for [Fauzan Zahtiyar](https://zahtiyar-personal-website.vercel.app/), a full-stack developer and graphic designer in Bandung, Indonesia.

## Local development

Install dependencies with `npm ci` and start Vite with `npm run dev`.
Run `npm run build` to create the static site in `dist/`. Preview it with `npx vite preview`.

## Editing the portfolio

- `src/app/portfolio.ts` contains contact details, profile URLs, case studies, additional GitHub repositories, skills and downloadable documents. Each case study pairs the problem and solution with an outcome, a breakdown of the stack or design choices and an optional practical check.
- `src/app/App.tsx` contains the introduction, navigation, biography, experience and contact section.
- `src/app/Work.tsx` provides category filters, grid and list views, live links, project details and the PDF chooser.
- `src/app/motion.ts` uses GSAP and ScrollTrigger for section reveals, scroll progress, the gallery and dialogs. Pointer-following previews and parallax only run on large screens with a fine pointer and hover support. The animations respect the visitor’s reduced motion preference.
- `src/imports/resume/` contains the three original PDFs. Keep the file names when replacing them or update both the imports and the download names in `portfolio.ts`. Vite includes the documents in the production build.
- `src/imports/fauzan.svg` is the header logo and browser icon. The larger illustration is `src/imports/fauzan.webp`. The original photograph remains separate.
- `src/styles/theme.css` defines the layout and interactions. Fontsource packages serve the fonts locally.

## Sources

The weekly paperwork time saving (37%) and peak concurrent yearbook visitors (150+) come from the CV. School enrollment (500+ students) describes the school community. The attendance simulation multiplies a chosen number of students by school days, assuming one record per student per day. It uses no live attendance data.

Engineering projects link to [GitHub](https://github.com/Ojannnn-prog). The design gallery uses Fauzan’s work from [Behance](https://www.behance.net/gallery/232181389/Portofolio). Experience and project outcomes come from the PDFs. The site links to [LinkedIn](https://www.linkedin.com/in/fauzanzahtiyar-dev/) and uses [fzahtiyar@gmail.com](mailto:fzahtiyar@gmail.com) for inquiries.
