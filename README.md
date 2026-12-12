# Alain David Berimana — Portfolio

Personal portfolio: **https://berimana.github.io**

Computer Science bachelor · Software & web developer · Aspiring cybersecurity engineer (Hack The Box, TryHackMe).

## How the automatic project list works

You never have to edit HTML to add a project.

1. **Live:** when someone opens the site, it asks the GitHub API for the public repos of `Berimana`. A repo you created five minutes ago is already there.
2. **Daily backup:** the workflow in `.github/workflows/deploy.yml` runs on every push and every day at 06:17 UTC. It saves all repos (with their languages) to `data/repos.json` and redeploys the site. Visitors see this copy if the GitHub API is busy (it allows 60 requests per hour per visitor).
3. **Your descriptions:** to improve how a project looks, edit `data/projects.json` (you can do this right in the GitHub web editor) and add an entry under `overrides`, using the exact repo name:

```json
"overrides": {
  "LUMI": {
    "title": "LUMI",
    "description": { "en": "What it does, in one line.", "fr": "Ce que fait le projet, en une ligne." },
    "details": { "en": "Longer text shown when the card is opened." },
    "tags": ["Python", "Machine Learning"],
    "demo": "https://...",
    "featured": true
  }
}
```

**Free tips that also improve the site:**
* Fill in the **About** box of each repo on GitHub (description, website, topics). The site reads them automatically.
* Write a `README.md` in each repo. The site shows a preview of it when a card is opened.
* Add `"hidden": true` to an override, or put the name in `"hide"`, to keep a repo off the site. Forks are never shown.

## Other things to edit

| What | Where |
|---|---|
| Hack The Box / TryHackMe profile links | `CONFIG` at the top of `assets/js/main.js` |
| Skills, experience, education (EN + FR) | `SKILLS`, `WORK`, `EDU` in `assets/js/main.js` |
| CV download | replace `assets/cv/CV_Alain_David_Berimana.pdf` (keep the same name) |
| Photo | replace `assets/img/profile.jpg` (square image) |
| Colours | variables at the top of `assets/css/style.css` |

## Tech

Plain HTML, CSS and JavaScript, with no framework and no build step. It is hosted for free on GitHub Pages and deployed with GitHub Actions.
