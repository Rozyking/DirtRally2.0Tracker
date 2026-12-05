# Changelog

All notable changes to this project are documented here.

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
