# Dirt Rally Tracker

A Vue 3 app for logging Dirt Rally 2.0 events and stage times. Sign in, track career events and challenges stage by stage, and see how your times improve on a chart. Data is saved per user in Firebase.

## Features

- **Accounts:** email/password or Google sign-in, a profile page with defaults (favorite car, rank, country) and a light/dark theme
- **Events tab:** separate Career, Challenges and History tabs with a count on each
  - Add, edit and delete events; the form only offers career types on the Career tab and challenge types on the Challenges tab
  - Accordion list with a progress bar per event and the last placement from your most recent result
  - Stage history: pick any stage in the event's country that has results to see its map and best times
  - Finished events move to History with a results summary (total time, personal bests)
- **Results:** add a stage result from an event (car and country filled in) or from the Stage Times tab
- **Stage Times tab:** country select (only countries with results), stage table, and a Chart.js line chart of your runs
- **Personal bests** are calculated automatically: the fastest time on a stage gets the star
- **Validation** on every form, and dates can't be in the future

## Tech

- Vue 3 (Options API), Vue Router and Pinia, built with Vite
- Firebase Authentication and Cloud Firestore, hosted on Firebase Hosting
- Bootstrap 5 via SCSS (brand theme and dark mode in `src/assets/scss/app.scss`) and Bootstrap Icons
- Chart.js

## Project Structure

```
src/
  main.js                 App entry point
  App.vue                 App shell: banner, user menu, tabs, routed view, footer
  firebase.js             Firebase setup (reads VITE_FIREBASE_* from .env)
  router/                 Routes (/login, /events, /times, /profile) and the signed-in guard
  views/                  EventsView, TimesView, ProfileView, LoginView
  stores/                 Pinia stores: authStore, eventsStore, resultsStore
  api/                    Firebase calls: AuthApi, UsersApi, EventsApi, ResultsApi
  models/                 Model (base), RallyEvent, Result, UserProfile, RallyTracker
  collections/            Collection (base), EventCollection, ResultCollection
  components/             Forms and modals (EventFormModal, ResultForm, ProfileForm, AuthForm, BaseModal),
                          selects (CarSelect, CountrySelect, StageSelect), event list (EventList, EventItem,
                          EventSummary, EventCategoryTabs), stage views (StageHistory, StageMap, StageChart,
                          StageTimesTable), and layout pieces (AppHero, AppFooter, TabBar, UserMenu, ...)
  data/                   Stage and car JSON, dropdown options, seed data
  helpers/                time.js (time conversion, today's date), ordinal.js, groupCars.js, routeSketch.js
  assets/                 Banner image and app-level SCSS
firestore.rules           Owner-only security rules with shape checks
```

Views load data and own the modal state, stores hold the state, and components only take props and emit events. Component styles live in scoped `<style>` blocks. Only app-wide styles stay in `app.scss`.

## Setup

```sh
npm install
```

Create a `.env` file in the project root with your Firebase web app values:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

Then start the dev server:

```sh
npm run dev
```

## Build and Deploy

```sh
npm run build     # production build into dist/
npm run deploy    # build, then deploy hosting and Firestore rules with the Firebase CLI
```

Deploying needs the Firebase CLI signed in to the project (`firebase login`).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).