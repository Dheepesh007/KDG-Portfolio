# Kuppam Dheepesh Gupta

My Angular portfolio as an AI/ML engineering student seeking Web Developer and Data Analyst roles. The source and the compiled site are included in the download.

## Run it locally

1. Extract the ZIP to its own folder. Keep your existing Ekalavya project separate.
2. Open the folder containing `package.json` in VS Code. Use Node.js 22.12+ on the 22.x line or Node.js 24.x.
3. In the VS Code terminal, run the following commands.

```sh
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). Stop the server with Ctrl+C.

## Edit the page

| Content | File |
| --- | --- |
| Name, email, phone and profiles | `src/app/profile.ts` |
| Main page and order of sections | `src/app/home/home.html` |
| Profile photo and project artwork | `public/images/` |
| Project descriptions and URLs | `src/app/projects/projects.ts` |
| Technical skills | `src/app/skills/skills.ts` |
| Internship and education | `src/app/about/about.html` |
| Kairo Studio | `src/app/activities/activities.html` |
| Navigation and contact | `src/app/navbar/` and `src/app/footer/` |
| Quick enquiry | `src/app/enquiry/` |
| Colour palette and reduced motion | `src/styles.css` |
| Résumé download | `public/Dheepesh-Gupta-Resume.pdf` |

The main route lives in `src/app/app.routes.ts`. Normal section links such as `/#projects` and `/#activities` work without extra routes. The analytics illustrations are conceptual. Replace them with your own dashboard screenshots if available.

## Build and test

```sh
npm run build
npm test
```

Run the build first. The tests load the compiled files in `dist` and simulate the form responses. They do not send enquiries.

## Quick enquiry

The local site and private preview open a draft in the visitor’s email app. The visitor sends it there or copies the message and emails it directly.

For direct submissions, enable form detection in your Netlify project, then deploy the contents of `dist`. For a Git deployment, `netlify.toml` sets the build command and publish folder. Keep the hidden registration form in `src/index.html`. When Netlify registers it, the button changes to **Send enquiry**. Check the **portfolio-enquiry** form in Netlify after a test submission. Set up email notifications separately if needed.

[Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/)
