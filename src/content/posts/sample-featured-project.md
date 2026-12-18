---
title: "Building a swimming performance prediction app"
date: 2026-11-20
summary: "I wanted a simple way to track my swimming prediction project progression, so I built one and learned plenty about scope, storage, and small-screen layouts."
category: Project
cover: ../../assets/placeholder/cover-project.svg
coverAlt: "Blue abstract project cover with layered white waves"
featured: true
repo: "https://github.com/jessieli8/swim-performance-prediction"
---

I wanted a simple way to track daily habits without another app asking for my email. So I built one over a weekend.

## What I built

It is a small page with a checklist, a streak counter, and a weekly view. Everything is stored in the browser, so there is nothing to sign up for.

<figure>
  <img src="../../assets/placeholder/diagram-placeholder.svg" alt="Diagram showing the habit tracker data flow">
  <figcaption>How the pieces fit together (sample diagram).</figcaption>
</figure>

The first version only had checkboxes. That was enough to catch a useful problem: I was collecting more details than I needed, and that extra friction made me skip the whole habit.

<figure>
  <img src="../../assets/placeholder/tall-placeholder.svg" alt="Tall placeholder illustration for a mobile habit tracker">
  <figcaption>A tall image check for narrow and reading-width layouts.</figcaption>
</figure>

## What I would change

Next up is syncing between devices and a few more tests. I would also simplify the starting state instead of trying to make every feature visible on day one.
