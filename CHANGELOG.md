# Changelog

What changed on [hygull.github.io](https://hygull.github.io/), newest first. It starts on 17 November 2026, when
the site became the Learnings hub; older history is in `git log`.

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
- **Claude group** with the Claude Code quick slides (320 slides).
- Green background for the selected item in the path and chapter sidebars (India theme).

### Changed

- The India theme's page background is white in light mode (it was light grey).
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
