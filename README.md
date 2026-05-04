# Personal Project Showcase App

A simple React single page application for displaying personal projects. The app
shows a starting list of projects, filters them with search, and lets a user add
new projects with a form.

## Features

- Add project form with title and description fields
- Search input that filters projects by title or description
- Clear search button
- Reusable project cards
- Local storage so added projects stay after refresh
- Responsive layout for mobile and desktop screens

## Component Hierarchy

- `App`: owns project data, search state, and add-project behavior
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
The project list is saved to local storage with `useEffect`.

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
