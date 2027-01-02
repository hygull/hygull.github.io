# Changelog

What changed on [hygull.github.io](https://hygull.github.io/), newest first, from the first commit in February
2017. Entries from November 2026 on are per day; the earlier years are summarised from the commit history, and
the pages they mention now live under [Archive](https://hygull.github.io/archive.html).

## 2 January 2027

### Added

- **English with Hindi**, a new group on the home page. First deck: English Tenses with Hindi, 21 slides with
  all 12 tenses in their four forms (affirmative, negative, interrogative, interrogative negative), Hindi
  clues for spotting each tense, common mistakes and a short practice.
- **Parts of Speech with Hindi**, the second English deck: the eight parts with their Hindi names, their kinds,
  one sentence with every part labelled, words that change part, common mistakes and a practice.

## 25 December 2026

### Added

- **Databases and Data Stores is complete** with four more tutorials, each run against a real server in a
  throwaway container: Elasticsearch and OpenSearch, Cassandra, Neo4j and Kafka. The group now has 11 pages.

### Changed

- **Roadmap trimmed to the site's focus.** The "To do" cards for Java, C#, Rust, PHP, Kotlin, R, Maven and Gradle,
  Cargo and Go modules, and Conda are gone; the site concentrates on full stack, Python and Go. Every group on
  the home page now lists only written tutorials.
- **Profile updated.** The home page introduction now reads practice head, with the path there: full stack
  engineer, then staff and principal software engineer.

## 24 December 2026

### Added

- **Seasons background.** A quiet moving background that follows India's six seasons by the calendar: winter
  snowfall, spring petals, summer sunlight in rays, monsoon rain with ripples, autumn leaves, early winter mist
  and light snow. It is drawn behind the page, is thinner on tutorial pages, and is switched off for readers who
  ask for reduced motion.
- **Season picker** in the top bar, in calendar order with the English name first and the months in each row
  (Winter · Shishir · Jan-Feb). It opens on the current season, the choice is remembered, and "No season" turns
  the background off.
- **India theme** for the whole site: saffron and green bands, navy text, a 24-spoke wheel, IBM Plex fonts. The
  earlier look stays available as "Classic" in the top bar.
- **Page motion:** headers rise in, sections appear as they scroll into view, the profile wheel turns, and a
  line under the top bar shows reading progress.
- **Forty planned tutorials written** (the first seven batches of the roadmap), each with examples that were
  run before publishing:
  - Web Frontend (complete, 9 pages): JavaScript, HTML5, CSS, Sass, Tailwind CSS, Bootstrap, Vue, Svelte, Angular.
  - APIs and Formats (complete, 10 pages): JSON, YAML, XML, cURL and HTTPie, Postman, OpenAPI and Swagger,
    GraphQL, gRPC and Protocol Buffers, WebSockets, SOAP.
  - Databases: SQL (with 10 exercises), SQLite, PostgreSQL, MySQL, MongoDB, DynamoDB, ClickHouse, each run
    against a real server in a throwaway container.
  - Redis: a general Redis tutorial beside the Pub/Sub notes.
  - Languages: Node.js, TypeScript, C, C++, Ruby.
  - Package Tools: npm, Yarn, pnpm, pip, pip-tools, pipx, uv, Poetry.

  The five planned groups are now real groups that list written and planned pages together.
- **Claude group** with the Claude Code quick slides (320 slides).
- Green background for the selected item in the path and chapter sidebars (India theme).
- A ripple on the profile links: a soft green fill spreads from where the pointer enters, with one ring running
  ahead of it.

### Changed

- The India theme's page background is white in light mode (it was light grey).
- Code blocks are highlighted in more languages (SQL, YAML, XML and others), which also colours the YAML blocks
  on the Cloud pages.
- The top bar is drawn by the site script from one list of groups and links; pages no longer repeat it by hand.
- Kubernetes and Helm pages re-run against a real single-node cluster, with command tables for `kubectl`.
- The four old root pages (`gallery`, `index2`, `index_mp3`, `index_backup`) moved into `archive/`. Their old
  root addresses no longer exist.

## 29 November 2026

### Added

- 16 tutorials: the Cloud and DevOps group completed (Kubernetes, Helm, Terraform, AWS, GCP, Azure), the Senior
  Skills group completed, and a new AI Engineering group (7 pages).

## 23 to 24 November 2026

### Added

- 11 tutorials in the Cloud and Senior Skills groups, written in a compact style with more diagrams.
- Redis group with a Pub/Sub notes page and interactive step-through diagrams.
- Three more groups of planned tutorials on the landing page.

## 20 to 22 November 2026

### Added

- React practice and Next.js practice pages (usage examples, then exercises with hidden solutions).
- A checker that type-checks and tests the React and Next.js examples inside a real project.
- Google Search Console verification file.

### Changed

- Next.js Essentials updated for Cache Components.

## 18 November 2026

### Added

- Go path: setup, basics, types, concurrency and practice.
- System Design path (12 pages) with Mermaid diagrams.
- QA group with a Playwright tutorial.
- Landing page: a sticky sidebar of paths, a back-to-top button, 54 planned tutorials listed as to-do entries,
  Apple Music and Amazon Music links in the profile header.
- SEO tags, structured data, `sitemap.xml`, `robots.txt` and a favicon.

### Changed

- Years of experience in the profile header are computed from the career start date.
- Person names removed from diagrams and generic examples.

## 17 November 2026

### Added

- Learnings became the landing page; the older content moved under Archive.
- Python paths: Basics, Advanced, In Practice and Design (principles and all 23 design patterns).
- Bash notes.
- A List / Grid / Cards view switch and a profile header on the landing page.
- Version numbers on the shared script and stylesheet addresses, so browsers pick up changes.

## 2020

### Added

- Lyrics page: new lyrics with recorded voice clips (`.ogg`), five more clips and tooltips on the clips
  (September).
- A script that walks the image folders and lists their paths, to add gallery images quickly (April).

### Changed

- Profile details and the home page (May, October).

## 2019

### Added

- Python example pages for exception handling and list comprehensions, and click-to-enlarge modal images on the
  home page (October).
- A contact form, a payment link and matching social-style buttons, with fixes for small screens (August to
  September).
- A Bootstrap 4 home page with fixed top navigation, image tiles, icons, shadows and a footer (July).
- Login and register demo pages: tooltips, an alert on login, a modal, icons and a phone-number field that
  strips non-digits (July).
- First React pages (`hello` and `react1`, with Babel in the browser) and an animated loader example (June).
- A simple Chart.js example (January).

## 2018

### Added

- A table you can drag, drop and resize (December).
- pandas notes in the README: `apply()`, `query()`, `at()`, sorting, and counting consecutive negative numbers in
  DataFrame columns (November to December).
- Charting library trials: NVD3 with D3 v5, ECharts, FusionCharts and Dygraphs (August).
- MathJax examples, including ASCII math and a LaTeX equation editor that updates as you type (August).
- A page for pasting several kinds of code and combining them into one document (August).
- Daily Python task pages: regular expressions, list comprehensions, lambda expressions, file handling,
  operator overloading, try / except / finally / else, and pandas DataFrame and Series answers (July to August).
- Code highlighting, Bootstrap 3.3.7 and a folder structure for the code pages (July).
- A jQuery web-request example (May) and a trial of a third-party one-page template (March).

### Changed

- The site went back to the previous design after the template trial (July).
- Links moved from `http` to `https` (August).

## 2017

### Added

- Pages that fetch a REST API and render the JSON: posts, products and a charts page (May to June).
- JavaScript pages: print numbers from 1 to N, a prime-number checker and animations (April).
- Python lessons on for loops and functions, and a restructure of the files (March).
- The first site, "Pythofrank" (February): a home page with a live clock, an about page, an examples page, and
  Python lessons on numbers, strings, tuples and lists, data types, `map()`, if-else, classes and exception
  handling, with a code prettifier, colour schemes for code and output, tooltips and responsive tables.
- Initial commit on 3 February 2017.
