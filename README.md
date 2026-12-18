# Project Reboot | GitHub Pages sandbox

Unofficial, work-in-progress campaign prototype. The supplied film is an unpublished Microsoft Developer X mockup, not a live post. No Microsoft source, review deck, internal recap, or credentials are in this repo. Public Pages means the site and film are publicly reachable; get approval before publishing. The `noindex` directive is not access control.

## Run locally / in Codespaces

Open this repo in Codespaces, or clone it locally. Start a static server with `python3 -m http.server 8000` at the repo root (Python 3; install it locally if needed). In Codespaces open the forwarded port as private. Open `/docs/` for the hub and `/projects/<seed-id>/` for the relevant exercise. The bundled `docs/` needs no build or credentials. The authoritative site data is `docs/data/projects.json`. `npm install && npm run build` rebuilds the client after changes to `src/`. Run `npm test` for the ledger parser tests; no dependencies are required for the tests. VS Code suggests Copilot and Copilot Chat; access depends on your own GitHub plan. Foundry/Azure are optional and not provisioned by this sandbox.

## Deploy the sample

1. Create a new sandbox repo (do not push to an existing production repository). Push these files to `main`.
2. Go to Settings → Pages and set Source to **GitHub Actions**. If you need a private pilot, verify both your plan and site access settings before enabling Pages. A private repository alone does not mean a private Pages site.
3. Run **Publish Project Reboot** from Actions. Open the emitted Pages link, then append `#launch` for the mock X entry point. Keep the sample badge clearly labeled. No real post is published.
4. Add the repo label `revived`. Open a test PR for a seed fix, complete the template, then review the diff and preview the text that will appear on the site. Apply `revived` before merge. The workflow reconciles labeled merged PRs into the public ledger and deploys in the same workflow, avoiding dependence on the automated commit triggering a new workflow. Manual runs can reconcile missed events. If the ledger push fails on a ruleset or overlapping commit, rerun the workflow; don't weaken rules on a production repo.

Hosted links assume a standard `<owner>.github.io/<repository>/` project site. Reviewers should approve workflows and ledger changes separately from participant fixes. Keep workflow edits maintainer-only, require review on `main`, and never give an unreviewed fork branch a publishing token. A real launch still needs Microsoft repo ownership, licensed seeds, validation of developer tooling, security and accessibility review, and named maintainers.

## Revive your own repo

Fix it in your existing repo; don't send your code to the Graveyard. Submit a small PR to the dedicated `submissions/` directory in this repo, with your project name in `project:` and a one-sentence `summary:`. Include a link to the merged fix under Evidence. Only submit links and content you have permission to share publicly. There's no adoption or upload lane on the campaign site.
