# Mission Control Dashboard

This is a frontend project that connects to ANT61's Beacon System API, serving as an interface between the users and the underlying system. The objective was to *"develop a mission control dashboard that gives an operator meaningful insight into the current state of the system"* as requested by ANT61 for their Web Stream Internship Task.

## 📋 Prerequisites
Please ensure that you have the following installed :
- [NodeJS](https://nodejs.org/)
- [NPM (Node Package Manager)](https://www.npmjs.com/)

## 🚀 Setup Guide

### 1. Clone the repository
```
git clone <repository-URL>
cd mission-control-dashboard
```
### 2. Install relevant dependencies
```
npm install
```

### 3. Configure environment variables
Create a `.env` file in the root directory of the project and add the following environment variables. Ensure that you have replaced `<YOUR_API_KEY_HERE>` with your API key. (An example file is also provided in the root directory as `.env.example`).
```
VITE_AUTH_URL=/auth-api
VITE_GRAPHQL_URL=https://api-demo.beacon.ant61.com/v1/graphql
VITE_API_KEY=<YOUR_API_KEY_HERE>
```

### 4. Start the application
You can start the application by running :

<div align="center">

| Command | Description |
| :---: | :---: |
| `npm run dev` | Starts local dev server with hot reload |
| `npm run build` | Creates a production build in `dist/` directory |
| `npm run preview` | Starts production build locally (need to run `npm run build` first) |

</div>

**Recommended for Review :** Run `npm run build` followed by `npm run preview` to view the production build.

However, simply launching the application with `npm run dev` will function the same but may load slower. Additionally, *Vite Dev. Tool Dock* may appear at the bottom-left corner of the page.

## 📄 License
This project utilises [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0.html).

Any utilisation of ANT61's logo throughout this project has been authorised by ANT61 (see copy of [authorisation email (PDF)](docs/ant61-authorisation.pdf)). Please note that any "blacked-out" areas are for privacy reasons.

## 📁 Project Structure
```
mission-control-dashboard/
├── 📁 docs/                  # Documentation and images
├── 📁 public/                # Contains logo + favicon files
├── 📁 src/                   # Project source code
│    ├── 📁 api/              # GraphQL -> authentication + API operations
│    ├── 📁 components/       # Shared UI elements
│    ├── 📁 helpers/          # Helper functions
│    ├── 📁 hooks/            # API hooks
│    ├── 📁 pages/            # Overview & Message Page
│    ├── 📄 App.tsx           # Base application component + routing
│    ├── 📄 index.css         # Global styles
│    └── 📄 main.tsx          # Application entry point
├── 📄 .env.example           # Sample environment variables
├── 📄 index.html             # HTML template
├── 📄 LICENSE                # Apache 2.0 license
├── 📄 package.json           # Project dependencies
├── 📄 README.md              # Project overview + setup guide
└── 📄 vite.config.ts         # Vite configuration
```

## ✏️ Notes
- For the status badges for the health row (i.e. battery, temperature, latency, and signal) the states `CRITICAL`, `WARNING`, and `NORMAL` were assumed based on research as the specifications did not provide sufficient information to address this.
- As my objective was to create a MVP, the colour palette that the dashboard was inspired by was found online via [X / Twitter](https://x.com/heydamir/status/2127852614994075657). The colour palette is called *"Cedar Smoke"* (an image of the palette is attached [here](docs/colour-palette.jpg)).
  - The MVP prioritised core functionality over visual refinements.
- As the API was not delivering any satellite info even if the beacon had a valid satellite UID, I discarded the visualiser row I was planning to implement for the MVP. Despite this removal, you may see a *Satellite Status Card* in the summary row.
  - This remains as if the API was correctly delivering satellite info; it would allow the operator to distinguish if the beacon is attached to a satellite.
