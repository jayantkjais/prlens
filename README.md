# PRLens

Trace a pull request through JavaScript and TypeScript imports. Open a standalone React Flow report with the changed files, downstream modules, suggested tests and source lines behind each finding.

## Try the demo

Use Node 22 or later and Git. From this repository run

    npm ci
    npm run demo

Open `report/index.html` in a browser. The fictional authentication change affects four modules and three tests. Select a test to follow its import chain. Switch to Architecture to see connections across the head revision. Search by path to navigate large projects. The graph displays up to 80 files at once. To compare counts, load a previous impact.json from disk.

## Analyze a Git checkout

Run `npm run build` here. From any target checkout with both commits and their history available, run

    node /absolute/path/to/prlens/dist/cli.js origin/main HEAD report

PRLens compares the merge base with the committed head. It ignores working tree edits. The output folder receives index.html, impact.json and summary.md, replacing prior reports. These include internal file paths and import names. Share them only with authorized reviewers.

## GitHub Actions

The workflow in .github/workflows/prlens.yml builds the base revision of PRLens and analyzes the PR without executing the submitted code. The first PR uses a pinned build because the initial base contains only a README. Open the workflow run for the review summary and download the prlens artifact for the interactive report.

For a different repository, package the CLI with `npm pack` and install the tarball in a trusted tools directory. With full checkout history, run the installed prlens command with the base and head SHAs as arguments. Use the generated summary.md in the job summary. The included workflow assumes this repository's source layout.

## Reading evidence

Arrows point from an imported file to its callers. Each step identifies the importing file, one-based source line, module specifier and resolved target. Impact selects one shortest path per dependent, preferring head evidence. Base-only paths can reveal removed dependencies. Renames appear as deletion and addition. Changed files are excluded from dependent counts. Existing changed or affected tests are suggested by filename or directory convention. The analyzer never runs them.

Review flags use sensitive filename keywords, deletions, unresolved relative imports or ten or more affected files including tests. These are heuristics. Static dependencies cannot prove a bug or establish test coverage.

## Development

- `npm test` builds the CLI and runs analysis, Git integration and report tests.
- `npm run test:browser` runs Chrome headlessly against the offline demo. Requires Google Chrome.
- `npm pack` produces an installable archive. The only runtime npm dependency is TypeScript.

## Scope

Static JS and TS imports, re-exports, literal dynamic imports and require calls. Type-only edges count. Uses one root tsconfig and tracked files. External config presets, nested projects, installed packages, computed paths and runtime wiring may be unsupported or missed. Only unresolved relative imports are flagged. The CLI holds both snapshots in memory with a 256 MiB Git output limit per command.

MIT license.
Tracked relative assets are included as graph endpoints. For missing relative imports under an explicit TypeScript outDir, PRLens infers source paths from rootDir when both are configured. This mapping assumes a standard compiler layout.
