# Flake Watch night target

Four small test suites with real test-order bugs: a retry policy that mutates its defaults, a release list sorted in place, a global Day.js locale and slugify's process-wide character map.

[Flake Watch](https://github.com/sanjucoder-96/nightshift-flake-watch) watches this repository overnight. Tirion writes each fix, Flake Watch runs every test order on a copy, and each fix arrives as a pull request. A fix is merged into `night-shift/staging` only after SonarQube's quality gate passes on its pull request. Nothing is merged into `main` automatically.
