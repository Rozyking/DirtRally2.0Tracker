# Changelog

All notable changes to this project are documented here.

## [5.1.0] - Final polish

### Added
- Stage history viewer on each in-progress event: pick any stage in the event's country that has results to see its map and best times.
- Events show "Last placement" (the position from the most recent result that has one).
- Personal bests are calculated automatically: the fastest time on a stage gets the star (`ResultCollection.markPersonalBests`).

### Changed
- The event form only offers career types on the Career tab and challenge types on the Challenges tab.
- The Stage Times country select only lists countries that have results.
- Dates in the event and result forms can't be in the future.
- Bigger hero title; red wording, icons and links use the light brand red in dark mode.

### Removed
- "Next stage" from events and the event form.
- The Personal best checkbox on the result form.
- The edit button on finished (History) events.

### Fixed
- Signing in with email or Google now lands on the Events page (the redirect ran before the user finished loading).
- `EventList` now passes results down to each event instead of dropping them.

## [5.0.0] - Final Project

### Added
- Vue Router with `/events` and `/times` views; Pinia `eventsStore` and `resultsStore`.
- `ResultFormModal.vue` shared by both views.
- Firebase Authentication (email and Google) with route guard, and per-user Firestore data for events and results
- Owner-only Firestore security rules with shape checks
- Skeleton loaders and a fade transition between tabs

### Changed
- `App.vue` is now a shell (banner, router view, footer); events and results logic moved into the views and stores.
- Stage Times selection lives in `resultsStore`, so it survives tab switches.

### Fixed
- Deleting an event ran when the confirm was cancelled; removed a stray `sass` import
