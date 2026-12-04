# MeetSync

A lightweight, responsive, front-end prototype for a student activity coordination platform.

## Features

- **Activity Explorer:** explore activities using a cost/social-energy map, category filters, and adjustable budget, distance, social energy, and time filters.
- **Participant privacy:** set weekly availability with Available / Maybe / Unavailable / Not shared states.
- **Progressive disclosure controls:** choose what organizers and other participants can see.
- **Saved and joined activities:** save ideas, inspect activity details, and join a sample activity.
- **Notification preference:** select the level of update frequency.
- **Responsive navigation:** switch between Home, Explore, My Availability, My Activities, Messages, and Profile.

## Run locally

No build tools or dependencies are required.

1. Download and unzip the project.
2. Open `index.html` in a modern browser.

For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `meetsync`.
2. Upload `index.html`, `styles.css`, `app.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Notes

This is a front-end prototype. Activity data is sample data, and changes are stored in the current browser using `localStorage`. There is no authentication, shared database, real invitation delivery, or server-side privacy enforcement. A production system would need a backend, access-control checks, and secure account management.

The project is intended as a prototype to support design iteration and usability evaluation. Test the interaction with representative users and document findings independently.
