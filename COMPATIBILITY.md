# Compatibility checks

These are maintainer-run tests on public Git history. Neither project is claimed as a user or endorser. Counts describe inferred impact, not verified defects or measured coverage.

| Repository and comparison | Changed | Dependent modules | Suggested tests |
| --- | ---: | ---: | ---: |
| [Ky](https://github.com/sindresorhus/ky/compare/13c8da559c940c4abd9c741a56ea4603c25a0383...1feef4d0774c3704a5bf1e36f3c9f4e10367b72a) | 51 | 3 | 45 |
| [Zod](https://github.com/colinhacks/zod/compare/4e12d593189e6fcc7f43b2624eeb85e527d9d213...43ef1883df72bf73116cd49c5f9e5be057a6ced1) | 38 | 152 | 136 |

To reproduce with v0.2.0, clone the linked repository with full history. Run the built CLI from that checkout with the two commit hashes in the comparison URL as separate arguments. No target dependencies are installed. Tests include changed tests. Changed files are excluded from dependent modules.

Ky references an external TypeScript preset. PRLens reports a partial configuration and continues with the available options. Both comparisons had zero unresolved relative imports. This does not guarantee that package aliases or runtime imports were resolved.
