# Portfolio

My portfolio site, built with [Astro](https://astro.build) and published at https://uthejkarnam.github.io

## Run it

    npm install
    npm run dev

`npm run build` type-checks the site and builds it into `dist/`.

## Add a project

Create a Markdown file in `src/content/projects/`. Copy the settings at the top of an existing file and change them. Set `caseStudy: true` to give the project its own page, using the text below the settings.

## Change details

Name, email and links are in `src/site.ts`. To show a CV button, put the PDF in `public/` and set `cv` there.

## Chart data

`src/data/` is built from the published results of my MSc thesis:
https://github.com/uthejkarnam/Agentic-AI-for-Autonomous-CI-CD-Pipeline-Management
