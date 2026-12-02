# React To-Do List — CI/CD Practical Exam

A simple React + Vite to-do list application, extended for a practical exam on
continuous integration and continuous deployment with GitHub Actions and
GitHub Pages.

The app is based on the open-source
[Phixyn/react-todo-app](https://github.com/Phixyn/react-todo-app) project. The
original application logic and design are preserved; this repository adds
automated tests, a three-stage CI/CD workflow, and GitHub Pages hosting.

## Features

- Add a task.
- Mark a task as completed.
- Delete a task.
- Empty tasks are rejected with a validation message.
- Tasks are stored in the browser's `localStorage` (no backend or database).
- Existing extras such as editing, theme switching, and the About page are kept.

## Live application

GitHub Pages: <https://ziadmohamed65.github.io/react-todo-cicd/>

## Tech stack

- React 19 + TypeScript
- Vite 7
- Vitest + React Testing Library + jsdom
- GitHub Actions
- GitHub Pages

## Local development

```bash
npm ci
npm run dev
```

Vite serves the app at <http://localhost:5173/react-todo-cicd/> because the
`base` path is configured for GitHub Pages.

## Tests

Automated component and integration tests use Vitest and React Testing Library.

```bash
npm test          # single run with coverage (used by CI)
npm run test:watch
```

The test suite covers rendering, adding a task, rejecting an empty task,
completing a task, and deleting a task, plus existing component/context tests.

## Production build

```bash
npm run build
```

The generated static site is written to `dist/`.

## CI/CD pipeline

Workflow file: [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml)

The workflow runs on every push to `main`, on pull requests targeting `main`,
and on manual `workflow_dispatch`.

| Job | Depends on | What it does |
| --- | --- | --- |
| `test` | — | Checks out the code, installs with `npm ci`, runs `npm test`. |
| `build` | `test` | Installs with `npm ci`, runs `npm run build`, and uploads `dist/` as the `production-build` artifact. |
| `deploy` | `build` | Downloads `production-build`, packages it as the official Pages artifact, and deploys it with `actions/deploy-pages`. Pull requests skip this job. |

Order: `test → build → deploy`. A failed test prevents the build; a failed
build prevents deployment.

## GitHub Pages configuration

- Pages source: **GitHub Actions**.
- Vite `base`: `/react-todo-cicd/`, matching
  `https://ziadmohamed65.github.io/react-todo-cicd/`.
- The router uses `import.meta.env.BASE_URL` as its basename.
- The build job also copies `index.html` to `404.html` so client-side routes
  still load when opened directly on GitHub Pages.

## License

MIT. See [LICENSE](LICENSE). Original project © Alpeche Pancha (Phixyn).
