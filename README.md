# GRPS Title I Handbook

The reimagined GRPS Title I Handbook: how Title I works at Grand Rapids Public Schools, what it can pay for, how scholars are chosen, what families and staff need to know, the monthly calendar, forms, and a page for each Title I school.

**Live site:** https://melatkins2-ops.github.io/grps-title-i-handbook/

## What's here

- `index.html`: the whole site (Home, My school, Calendar, Forms, Guides)
- `hero.jpg`, `grps-logo.png`: images
- `CI_Calendar_High_Level.pdf`, `GRPS_CI_Calendar_by_Level.docx`: the continuous improvement calendar files linked from the Calendar page

## What is not here, on purpose

This site is public: anyone with the link can open it. The Title I team's working tools stay in a private version for the team only:

- staff names in the Activity Logs
- school reviews, fix lists and the "Money follows need" roll-up
- school readiness (which documents each school is missing)
- On-Site Review preparation and study guides

Links to Google Drive files still require a GRPS sign-in.

## Related site

[Title I NOW](https://melatkins2-ops.github.io/grps-title-i-now/) holds the monthly brief, the 2026–27 roadmap and the editable GRPS templates.

## Updating the site

Changes go on a branch and through a pull request. GitHub Pages publishes `main` automatically, usually within a minute or two of a merge.

## Automated site check

Every pull request and every push to `main` runs **Site check** (`.github/workflows/site-check.yml`). It opens every page of the site at desktop (1366px) and phone (390px) widths and fails if a page throws a JavaScript error, a local file is missing, or the page scrolls sideways.

Maintained by GRPS Community & Student Affairs.
