# Contributing to PRLens

Start with the [open issues](https://github.com/praveen-tripathi0/prlens/issues). A small reproducible example of a missed import is especially useful. Please use fictional paths and source code that you can share publicly.

1. Fork the repository, clone your fork and create a branch from main.
2. Use Node 22 or newer. Run `npm ci`, then `npm test`. With Chrome installed, run `npm run test:browser`.
3. For analyzer changes add a minimal base and head fixture to engine.test.cjs. Assert the caller, source line and snapshot where relevant. For UI changes include a screenshot of the demo.
4. Format edited files with the installed Prettier and open a focused pull request describing what changed, how you tested it and any limitations.

For feedback after trying PRLens, share the language, approximate project size, and whether a suggested test or path changed your review. Avoid confidential file paths or raw private reports. Contributions are licensed under MIT.
