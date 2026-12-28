# Mission Control Dashboard

This is a frontend project that connects to ANT61's Beacon System API, serving as an interface between the users and the underlying system. The objective was to *"develop a mission control dashboard that gives an operator meaningful insight into the current state of the system"* as requested by ANT61 for their Web Stream Internship Task.

## 📋 Prerequisites
Please ensure that you have the following installed :
- [NodeJS](https://nodejs.org/)
- [NPM (Node Package Manager)](https://www.npmjs.com/)

## 🚀 Installation Guide

### 1. Clone the repository
```
git clone <repository-URL>
cd telemetry-dashboard
```
### 2. Install relevant dependencies
```
npm install
```

### 3. Configure environment variables
Create a `.env` file in the root directory of the project and add the following environment variables. Ensure that you have changed `<API_KEY_HERE>` with your API key.
```
VITE_AUTH_URL=/auth-api
VITE_GRAPHQL_URL=https://api-demo.beacon.ant61.com/v1/graphql
VITE_API_KEY=<API_KEY_HERE>
```

### 3. Start the application
You can start the application by running :
```
npm run dev
```

## 📄 License
This project utilises [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0.html).

Any utilisation of ANT61's logo throughout this project has been authorised by ANT61 (see copy of [authorisation email (PDF)](docs/ant61-authorisation.pdf)). Please note that any "blacked out" areas are for privacy reasons.
