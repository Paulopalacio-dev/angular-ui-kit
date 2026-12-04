# Showcase Module

Vertical slice responsible for demonstrating `ui-kit` components in an interactive specimen format.

## Routes

- `/` — `ButtonSpecimenPageComponent` (interactive workbench and variant matrix for `<uk-button>`).

## State Boundaries

- **UI State**: `ShowcaseUiStore` (`stores/showcase.store.ts`) — manages interactive workbench controls and press telemetry.
- **Server State**: None (static component demonstration).

## Cross-Module Contract

External consumers and the routing layer must import exclusively from `@demo/modules/showcase`.
