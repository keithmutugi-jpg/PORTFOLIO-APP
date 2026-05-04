# Portfolio Platform SPA

A responsive React single page application for a creative agency portfolio. The
app shows existing projects, filters them dynamically through search, and lets a
user add new projects with a form.

## Features

- Landing page with a strong portfolio-style hero section
- Reusable project cards for showcasing case studies
- Search input that filters projects by title, category, year, summary, or tags
- Controlled form for adding new projects dynamically
- Responsive layout for mobile, tablet, and desktop screens

## Component Hierarchy

- `App`: owns project data, search state, and add-project behavior
- `Hero`: displays the landing page introduction and project count
- `SearchBar`: receives the search value and reports changes back to `App`
- `ProjectGrid`: renders filtered project cards or an empty state
- `ProjectCard`: displays one project using props
- `ProjectForm`: manages form input state and submits new project data

## State and Events

`App` stores the main `projects` array and the current `searchTerm`. The
filtered project list is calculated with `useMemo` so the UI updates whenever
projects or the search term changes.

`ProjectForm` uses controlled inputs for each field. On submit, it creates a
project object, passes it to `App` through `onAddProject`, and resets the form.

## Run Locally

```bash
npm install
npm run dev
```

## Check the Project

```bash
npm run test
npm run lint
npm run build
```
