# My Portfolio 🚀

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Node.js](https://img.shields.io/badge/Node%20js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=Vite&logoColor=yellow)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white) ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

## What is this?

my portfolio is designed to showcase my career history, skill sets, and more.

View the [site](https://pratiksinghlad.github.io/).

**This portfolio code is free to use, and no attribution is required.** You can fork or download this repository to customize it for your own use. Please don't forget to leave a ⭐ if you like this portfolio!

![screenshot](/public/images/screenshot.jpg)

## Features

✅ Open source (free to use, no attribution required)  
✅ Built with Vite for lightning-fast development  
✅ Responsive design & mobile-friendly  
✅ TypeScript checking and Prettier formatting  
✅ Static site published to GitHub Pages

## Quick Setup

1. Ensure you have [Node.js](https://nodejs.org/) 22 or newer installed. Check your installation by running:

   ```bash
   node -v
   ```

2. In the project directory, install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:5173](http://localhost:5173) to view the app in the browser.

5. Customize the template by navigating to the `/src/components` directory. Modify texts, pictures, and other information as needed.

The page will automatically reload when you make changes. Prettier formats the code on save.

## Deployment

Pushes to `main` build the site and publish the `build` folder to the `gh-pages` branch. GitHub Pages serves that branch, and its CDN compresses the HTML, CSS, and JavaScript on the way to the browser.

Pull requests run the same lint and build without deploying.

## Visits

Cloudflare Web Analytics is free and works on GitHub Pages. A small beacon script is added only when a site token is present. Without the token, the page is unchanged.

The token is public by design: it only attributes page views to this site. Keep an account API token out of this variable. An API token pasted here would be published in the HTML.

### Where the token comes from

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com/) and open **Web analytics**. Direct link shape: `https://dash.cloudflare.com/?to=/:account/web-analytics/overview`.
2. Select **Add a site**. Hostname: `pratiksinghlad.github.io`. This hostname is not proxied through Cloudflare, so use the manual snippet.
3. Open **Manage site** and copy the token inside the snippet (`"token": "..."`).

In **Manage site**, turn off exclusion of EEA, UK, and Switzerland visitors if you want those countries in the counts. On the free plan that exclusion is on until you switch it off, which drops visits from the UK and Europe.

### Local

Copy `.env.example` to `.env` (gitignored) and set:

```bash
VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN=the-site-token
```

Restart `npm start`. Leave the value empty to develop without the beacon.

### GitHub Actions

Repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.

| Name | Value |
| --- | --- |
| `VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN` | The same site token |

Pushes to `main` pass the secret into the build, and the published page includes the beacon. A build with no secret still succeeds and simply omits the beacon. Fork pull requests do not receive repository secrets.

### What you can read on the free plan

After a few minutes, open that site in **Web analytics**. The chart is page views and visits. Below it: countries, referrers, browsers, and devices, for at least the last 30 days. You can track up to 10 sites that are not proxied through Cloudflare.

**People vs bots:** **Add filter** → **Exclude Bots**. **Yes** keeps visits Cloudflare treats as people. **No** also includes bots that executed the script. The gap between those two totals is the bot share. It is not an “AI agent” label. Clients that never run JavaScript (many crawlers and fetch-style agents) are missing from both numbers. An agent that drives a real browser can be counted as a person.

These free Cloudflare features need a domain proxied through Cloudflare. `pratiksinghlad.github.io` is served by GitHub, so they do not apply here:

- Zone analytics: requests, bandwidth, unique visitors, and requests by country. On Free those totals include crawlers and threats. Separate page-view and visit metrics from edge logs start on Pro.
- Bot Fight Mode: challenges some known bots. It does not list AI agents.
- Bot scores (verified bot, automated, likely human) are paid Bot Management, not the free plan.

## Continuous Integration/Continuous Deployment

This project uses GitHub Actions for CI/CD:

### Automated Workflows

1. **Build Verification**

   - Runs on every push and pull request to the main branch
   - Installs dependencies from the lockfile with Node.js 22
   - Lints and builds the static site
   - Uploads a compressed build artifact on pushes to main

2. **Deploy**
   - Publishes that artifact to the `gh-pages` branch as one orphan commit
   - Skips Jekyll so GitHub Pages serves the files as a static site

### Status Badges

![Build Status](https://github.com/pratiksinghlad/pratiksinghlad.github.io/actions/workflows/build.yml/badge.svg)

## Code Quality and Development Tools

### TypeScript and Prettier

- **TypeScript**: The build fails when types, function length, or naming rules fail
- **Prettier**: Formats code on save
- **VS Code Integration**: Works with the settings in this repository

### Development Server

The project uses Vite as the development server, offering:

### VS Code Configuration

The repository includes optimized VS Code settings for:

- Automatic code formatting on save
- TypeScript integration
- Recommended extensions

You don't need to configure anything - it works out of the box!
