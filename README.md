# PRLens

Run on Node 22+ with Git. From this directory run npm ci, then npm test and npm run demo. Open report/index.html.

## Analyze another repository

Run npm run build here. From the target Git checkout run

    node /absolute/path/to/prlens/dist/cli.js origin/main HEAD report

Fetch both refs and their history first. The CLI compares the merge base to the committed head. Local edits are excluded. The output directory receives index.html and impact.json, replacing previous reports. The included workflow analyzes PRs to PRLens itself once present on the base branch. It builds the base revision and reads PR blobs without executing PR code.

## Reading results

Each path starts at a changed file. Each successive edge identifies the importing file, its one-based source line, the module specifier and resolved target. The engine selects one shortest path per dependent, preferring head evidence. Base-only paths can reveal removed dependencies. Renames appear as deletion and addition. Changed files are excluded from dependent counts. Existing test files in the affected or changed set are recommended by filename or directory convention and are never run by the analyzer.

Review flags use filename keywords, deletions, unresolved relative imports or at least ten impacts including tests. These are heuristics. Changes without flags can still cause regressions.

## Scope

Static JS and TS imports, re-exports, literal dynamic imports and require calls. Type-only edges count. Uses a single root tsconfig and tracked files. External config presets, nested project configurations, installed packages, computed paths and runtime wiring may be unsupported or missed. Only unresolved relative imports are flagged. The CLI holds both snapshots in memory with a 256 MiB Git output limit per command. Use on small to medium repositories.

MIT license.

