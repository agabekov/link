---
name: Daniyar Agabekov
description: A personal page in the style of a magazine.
colors:
  background: "#fcfaf5"
  text: "#292724"
  secondary: "#69655f"
  line: "#d6cfc0"
  accent: "#854634"
  selection: "#eeddd1"
typography:
  display:
    fontFamily: "'Old Standard TT', Georgia, serif"
    fontSize: "clamp(34px, 7vw, 64px)"
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "'Old Standard TT', Georgia, serif"
    fontSize: "clamp(34px, 5.1vw, 50px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  body:
    fontFamily: "'Onest', sans-serif"
    fontSize: "clamp(16px, 1.8vw, 18px)"
    fontWeight: 400
    lineHeight: 1.52
  heading:
    fontFamily: "'Onest', sans-serif"
    fontSize: "clamp(14px, 1.55vw, 16px)"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.035em"
  quote:
    fontFamily: "'Onest', sans-serif"
    fontSize: "clamp(16px, 2vw, 20px)"
    fontWeight: 400
    lineHeight: 1.45
  social:
    fontFamily: "'Onest', sans-serif"
    fontSize: "clamp(14px, 1.55vw, 16px)"
    fontWeight: 400
    lineHeight: 2
  story:
    fontFamily: "'Onest', sans-serif"
    fontSize: "clamp(17px, 2vw, 21px)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.02em"
rounded:
  portrait: "50%"
  focus: "2px"
  cover: "3px"
spacing:
  column-gap: "clamp(30px, 4.5vw, 44px)"
  section-space: "clamp(21px, 3vw, 30px)"
  mobile-margin: "22px"
components:
  full-name:
    textColor: "{colors.text}"
    typography: "{typography.display}"
  quote:
    textColor: "{colors.secondary}"
    typography: "{typography.quote}"
  social-nav:
    textColor: "{colors.text}"
    typography: "{typography.social}"
  lead-story:
    textColor: "{colors.text}"
    typography: "{typography.lead}"
  writing-list:
    textColor: "{colors.text}"
    typography: "{typography.story}"
  project-entry:
    textColor: "{colors.text}"
    typography: "{typography.body}"
---

# Daniyar Agabekov

## Журнал

The page uses warm paper, dark text and small terracotta section headings. Keep the portrait, full name, personal quote and social links centered. Use whitespace below the header, between posts and between sections. Keep the page light in both system themes, with flat surfaces and no decorative motion.

## Typography and links

Old Standard TT sets the name and latest article. Onest sets the playlist title, other titles, descriptions and links. Both fonts ship locally in Cyrillic and Latin WOFF2 subsets. Article titles wrap in full. Text links use fine underlines, except for the article headlines and the playlist row. Links change color on hover and show a 2px outline on keyboard focus.

## Layout

The page takes 86% of the viewport up to 840px. Two equal columns share a common gutter. The circular portrait keeps its original crop at 1.25 scale around 50% 28%.

At 680px and below, stack the sections in reading order with 22px side margins. The name scales from 30px to 42px and the lead from 29px to 36px. Keep the quote balanced and the full calendar visible.

## Blog

The heading pairs «Блог» with «Перейти в блог». Ghost supplies up to five posts, newest first. The first headline occupies the left column and the others stack on the right. A single headline spans both columns. The lead stays first on mobile.

Show «Загружаем посты…» while fetching posts, «Не удалось загрузить посты.» on failure and «Пока нет опубликованных постов.» when Ghost returns an empty list. Only display posts returned by Ghost. Keep the blog link available in every state.

## Work and projects

Show the current Kaspi.kz role, the Aviata newsletter and the career link on the left. Stack Verdict and NoName on the right, each with a short description. Work precedes projects on mobile.

## GitHub

Load the last year of public activity for agabekov from the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api). The seven-row SVG scales to the available width. It uses five shades derived from the section heading color and the page background, a title for each day, an accessible date range and a visible yearly total. Keep the profile link available during loading and on failure. Never substitute invented activity.

Place abbreviated month labels below the grid. On narrow screens, show every other label and keep the full grid visible.

When updating `assets/github-calendar.js`, set its `?v=` in `index.html` to the first eight characters of the new SHA-256 hash. This keeps cached scripts from targeting outdated elements after a layout change.

## Music

The entire row opens the Spotify playlist. The cover, title and arrow remain visible on phones. The seven featured artists appear in three lines above the mobile breakpoint. The cover and artist list are static. Update them alongside the playlist link, name and accessible label when changing playlists.
