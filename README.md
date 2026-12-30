# Reaperotics website

Edit source files under `src/pages/`, `src/components/`, `src/styles/` and `src/scripts/`. `src/template.html` controls assembly. Do not edit generated root index.html or route copies directly.

Run `python scripts/build_site.py` then `python scripts/sync_routes.py` to rebuild locally. GitHub Actions also rebuilds after pushes to main and the modular development branch.

Standalone credentials and internship pages remain in their own folders. Existing route directories and legacy assets are retained for URL compatibility.

Domain descriptions: `src/data/domains/`. Detailed internship curricula: `src/data/internships/`. Team profiles: `src/data/people/team.js`. These files are JavaScript object fragments assembled by the build; retain surrounding punctuation.
