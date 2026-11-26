# Changelog

All notable changes to this project are documented here.

## [4.0.0] - Models and collections refactor

### Added
- `src/models/Model.js`: base class (id, `clone()`, `toObject()`) shared by all models (inheritance, DRY).
- `src/models/Result.js`: `Result` model with `isInCountry()` / `isForStage()`.
- `src/models/RallyEvent.js`: `RallyEvent` model that owns progress logic (`addResult()`, `removeResult()`, `recalculateProgress()`) and form-to-model field mapping (`fieldsFromForm()`, `applyForm()`).
- `src/collections/Collection.js`: generic collection with `add`, `remove`, `findById`, `filter`, `sortBy`, `nextId`.
- `src/collections/ResultCollection.js` and `EventCollection.js`: model-specific queries (`forCountry()`, `removeResult()`).
- `src/models/RallyTracker.js`: view-model composing both collections; owns cross-collection operations (save/delete event, add/delete result).
- `AppHero.vue` and `AppFooter.vue`: single-purpose components pulled out of `App.vue`.
- DocBlocks on every new class, method, and component.

### Changed
- Seed data is converted into `Result` / `RallyEvent` instances on load (`RallyTracker.fromSeed()`); events and the results list share the same `Result` objects.
- `App.vue` now only handles UI state (selection, modals) and delegates data rules to the tracker. Removed `nextId()`, the inline field mapping, and the progress calculation from it.
- Deleting is done by removing the object itself.
- Progress calculation no longer divides by zero when an event has no stage count.

### Removed
- Local storage code is disabled so it does not load the old plain-object format (to return with factories).
