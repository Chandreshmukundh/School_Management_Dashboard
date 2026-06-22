# School Management Dashboard

React + TypeScript app for managing student and teacher records. Built with Redux Toolkit, Chart.js, and SCSS.

## Features

- Dashboard with summary cards and bar charts
- Add/edit/delete students and teachers
- Search, filter, sort and paginate records
- Data saved to localStorage so it persists on refresh

## Getting started

Need Node 18+.

```bash
npm install
npm run dev
```

## Tech used

- React 18, TypeScript
- Redux Toolkit (state management)
- React Router v6
- Chart.js + react-chartjs-2
- SCSS for styles
- Vite as build tool

## Notes

- No backend – everything runs in the browser
- localStorage is fine for this since it's a frontend-only project
- Admission numbers and employee IDs are manually entered by admin
- Delete uses window.confirm to keep things simple (no extra modal needed)
