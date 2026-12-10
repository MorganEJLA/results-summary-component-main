# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Frontend Mentor - Results summary component solution](#frontend-mentor---results-summary-component-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [AI Collaboration](#ai-collaboration)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

### Screenshot

![](./screenshot.jpg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: (https://morganejla.github.io/results-summary-component-main/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- `rem` units
- Media queries (desktop-first, using `max-width`)
- Vanilla JavaScript (plain JS with no library or framework)
  - The Fetch API with `async`/`await`, to load the scores from `data.json`
  - DOM manipulation with `createElement` and `append`, to build each summary row from the data
- JSON as the data source for the summary rows

### What I learned



- A selector like `.summary li` targets the list items, while `.summary ul` targets the list itself. Mixing them up caused a bug.

- `await` pauses until a promise finishes. `fetch` and `.json()` each need one.
- Icons that only decorate a label should have an empty `alt=""` so screen readers skip them.

```js
data.forEach((item) => {
  const row = document.createElement("li");
  row.className = item.category.toLowerCase();
  // build the label, score and icon, then append to the list
});
```

### Continued development

- Hover and focus states for interactive elements
- Getting more comfortable reading and reviewing code written with an AI agent

### AI Collaboration

- **Tool:** Claude (Claude Code in VS Code), guided by the challenge's `AGENTS.md`
- **How I used it:** as a mentor. It asked questions and gave hints instead of writing the solution. I used it to debug my layout and to understand how to build the summary rows from JSON.
- **What worked well:** getting one small step at a time, and having it check my attempts.
- **What didn't:** the default beginner-level hints were slower than I needed, so I added my own preferences to a local `CLAUDE.local.md` file.

## Author

- Website - [Morgan Jones Dev](https://morganjonesdev.com)
- Frontend Mentor - [@MorganEJLA](https://www.frontendmentor.io/profile/MorganEJLA)
