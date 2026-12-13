# Working agreement for this repo

- **Always use Docker Compose** to run the app and test scripts — never the
  host runtimes: `docker compose up` for the preview server,
  `docker compose run --rm web ruby script/smoke.rb` (and
  `script/invariants.rb`) for checks. (The pre-commit hook is the one
  exception: host-side by design so commits stay fast.)
- **TDD**: write the failing test/check first and watch it fail, then
  implement until it passes. Every bugfix gets a regression check in
  `script/invariants.rb` (extend `script/smoke.rb` if it is HTTP-level).
- **Atomic commits**: one logical change per commit, verified green
  (invariants + smoke) before committing. No bundling unrelated changes.
