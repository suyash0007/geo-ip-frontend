# Geo IP Tracker — Frontend

## Introduction

Geo IP Tracker is a web app that lets you look up any IP address and see where it is in the world. After logging in, you get your own location by default, then you can search for other IPs, view details (city, region, timezone, ISP), and see each result on an interactive map. Search history is saved so you can jump back to any previous lookup. This folder contains the **frontend**: a React + Vite + TypeScript UI that talks to the backend for auth and IP geolocation.

## Screenshots

**Login**

![Login page](./screenshots/login.png)

**Home — Geo IP Tracker**

![Geo IP Tracker home](./screenshots/home.png)

Place your screenshots in the `screenshots/` folder as `login.png` and `home.png` if they are not there already.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment**  
   Copy `.env.example` to `.env` and set:
   - `VITE_API_BASE_URL` — backend URL (e.g. `http://localhost:8000`)

## Run

- **Development**
  ```bash
  npm run dev
  ```
- **Build**
  ```bash
  npm run build
  ```
- **Preview production build**
  ```bash
  npm run preview
  ```

## Tech

- React 18, TypeScript, Vite
- Tailwind CSS, React Router, Axios
- Leaflet / React-Leaflet for the map

Ensure the backend is running and reachable at `VITE_API_BASE_URL` for login and IP lookup.
