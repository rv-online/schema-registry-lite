# Schema Registry Lite

TypeScript registry project for storing schema versions, validating compatibility, and surfacing evolution history.

## Why This Exists

Modeled after the kind of internal platform component teams use to keep event schemas from drifting into production breakage.

## What This Demonstrates

- versioned schema registration and compatibility checks
- history-aware views instead of flat file storage only
- tests focused on platform rules rather than boilerplate

## Architecture

1. schema versions are stored against named subjects
1. compatibility rules compare new versions against existing history
1. query surfaces summarize registration and evolution state

## Run It

```bash
npm test
npm run build
```

## Verification

Run `npm test` and `npm run build` before publishing changes.
