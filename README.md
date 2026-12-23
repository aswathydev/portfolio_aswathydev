# React Native Developer Portfolio

A responsive React + Vite portfolio recreated from the publicly visible structure and content of the reference website. This is a fresh implementation, not the original site's source code.

## 1. Run locally

Install Node.js, then:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 2. Customize your details

Open `src/App.jsx` and edit:

- `profile`: name, role, intro, location, email, GitHub, LinkedIn and resume path.
- `skills`: your technologies and tools.
- `experience`: your work history.
- `projects`: your real projects and descriptions.

The About section currently uses example experience figures. Update them to match your actual profile before publishing.

## 3. Add your resume

Put your PDF file in the `public` folder and name it `resume.pdf`, or update `profile.resume`.

## 4. Build and deploy to Vercel

```bash
npm run build
```

Push the project to GitHub. In Vercel, choose **Add New → Project**, import the repository, and use the defaults for Vite:

- Build command: `npm run build`
- Output directory: `dist`

## Notes

- Replace all placeholder names, links, company names and project details.
- The project artwork is made with CSS and icons; replace it with genuine app screenshots if you have permission to share them.
- The original reference site's exact source, assets and styling are not included.
