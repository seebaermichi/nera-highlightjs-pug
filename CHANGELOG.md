# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-12-21

### Fixed

-   `hljs.highlightAuto` picks Pug again for templates that highlight.js
    11.13.0 took for GML (whose new rules score `.member` and `name(`, which
    Pug lines such as `header.nav(data-nav)` are full of). Class and id
    shorthand and attribute names now count once each, `each … in` counts
    like `mixin`, the JavaScript of a `- const|let|var` line counts too, a
    `+mixin(…)` call weighs more, and piped text that opens with `#{`
    (`| #{ name }`) counts like the same text after a tag. Only detection
    changes: every token keeps its scope, and the highlighted HTML is
    unchanged.

## [1.1.0] - 2026-11-28

### Changed

-   `engines` documents the real Node floor, `>=22.12.0` (was `>=20`):
    Node 20 is past its end of life, and the package's tooling (vitest,
    `nera-stan`) needs 22.12. The grammar in `src/` and the files in `dist/`
    are unchanged.
-   Development: `npm run lint` runs `nera-stan`, the Nera style check, and
    `npm test` runs the suite once (`npm run test:watch` for watch mode).

## [1.0.4] - 2026-10-11

### Changed

-   README shows the Test workflow and npm version badges under the title, like every other Nera package.

## [1.0.3] - 2026-10-10

### Changed

-   README: link `@nera-static/plugin-code-blocks`, now released, which
    registers this grammar for Nera sites by default.

## [1.0.2] - 2026-10-10

### Added

-   README: link to the live demo page (GitHub Pages), which shows real
    templates in stock highlight.js themes with each token's scope on hover

## [1.0.1] - 2026-10-10

### Fixed

-   Block expansion after `when` and `default` (`when 0: p none`,
    `default: p other`): the tag after the `:` is highlighted as a tag, no
    longer as part of the JavaScript value

## [1.0.0] - 2026-10-10

### Added

-   Pug grammar for highlight.js 11, registered as `pug` with the alias
    `jade`: tags, class and id shorthand, attributes with JavaScript values
    (also across lines), keywords (`extends`, `block`, `include`, `mixin`,
    `if`, `each … in`, `case`, …), include and extends paths, mixin
    declarations and calls, `&attributes`, comments, doctype, piped text,
    block expansion, `-` code lines, `=` and `!=` output, `#{}`, `!{}` and
    `#[]` interpolation, filters and literal HTML lines
-   JavaScript and XML as sub-languages, plain text when they are not
    registered
-   Relevance tuned for `highlightAuto`: prose and other languages are not
    detected as Pug
-   `dist/pug.min.js` (registers itself on the global `hljs`, like
    highlight.js's CDN files) and `dist/pug.es.min.js` for browsers
