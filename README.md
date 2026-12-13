# React To-Do List — CI/CD Practical Project

A simple React To-Do List application developed to demonstrate Continuous Integration (CI) and Continuous Deployment (CD) using GitHub Actions.

The main objective of this project is to implement and demonstrate an automated CI/CD pipeline that tests, builds, and deploys an application whenever changes are pushed to the GitHub repository.

## Project Requirements

This project demonstrates the following CI/CD concepts:

- GitHub repository management and version control.
- Automated workflows using GitHub Actions.
- Automated testing to verify application functionality.
- Automated production builds.
- Separate workflows for Test, Build, and Deploy.
- Artifact sharing between workflows.
- Automatic deployment to a real hosting platform.
- Continuous deployment of code changes to a live website.

## Application Features

The application is a simple To-Do List with the following functionality:

- Add new tasks.
- Mark tasks as completed.
- Edit existing tasks.
- Delete tasks.
- Validate empty task submissions.
- Save tasks using browser localStorage.
- Switch between available themes.

## Live Application

**GitHub Pages:** https://ziadmohamed65.github.io/react-todo-cicd/

## Technology Stack

- React 19 + TypeScript
- Vite 7
- Vitest
- React Testing Library
- GitHub Actions
- GitHub Pages

## CI/CD Pipeline

The project uses three separate GitHub Actions workflow files:

```text
.github/
└── workflows/
    ├── test.yml
    ├── build.yml
    └── deploy.yml
```

### 1. Test Workflow

File: `test.yml`

- Triggered automatically when code is pushed to the `main` branch.
- Checks out the repository.
- Sets up Node.js.
- Installs project dependencies using `npm ci`.
- Runs automated tests using `npm test`.

### 2. Build Workflow

File: `build.yml`

- Triggered automatically after the Test workflow completes successfully.
- Checks out the tested source code.
- Installs project dependencies.
- Generates the production build using `npm run build`.
- Prepares the application for GitHub Pages.
- Uploads the generated `dist/` folder as a `production-build` artifact.

### 3. Deploy Workflow

File: `deploy.yml`

- Triggered automatically after the Build workflow completes successfully.
- Downloads the `production-build` artifact from the previous workflow.
- Uploads the production files as a GitHub Pages artifact.
- Deploys the application to GitHub Pages.

### Pipeline Execution Order

```text
Push code to main
       |
       v
  Test Workflow
       |
       v
  Build Workflow
       |
       v
 Upload Build Artifact
       |
       v
 Deploy Workflow
       |
       v
  GitHub Pages
       |
       v
  Live Application
```

Each stage depends on the successful completion of the previous stage. If testing or building fails, deployment will not proceed.

## Automated Testing

The project uses Vitest and React Testing Library to verify application functionality.

The test suite covers:

- Application rendering.
- Adding new tasks.
- Rejecting empty task submissions.
- Marking tasks as completed.
- Deleting tasks.
- Existing component and context functionality.

Tests are executed automatically as part of the CI/CD pipeline.

## Local Development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Run automated tests:

```bash
npm test
```

Build the production application:

```bash
npm run build
```

The production files are generated inside the `dist/` directory.

## Deployment

The application is hosted using GitHub Pages.

Every successful push to the `main` branch automatically triggers the following process:

1. The application is tested.
2. The production build is generated.
3. The build artifact is transferred to the deployment workflow.
4. The application is deployed to GitHub Pages.
5. The updated version becomes available on the live website.

## Project Objective

The primary objective is not to demonstrate complex application functionality, but to demonstrate a complete automated CI/CD process using GitHub Actions.

The project shows how developers can automate testing, building, artifact management, and deployment to ensure that code changes are delivered to a live application with minimal manual intervention.

## License

MIT License. See [LICENSE](https://github.com/Ziadmohamed65/react-todo-cicd/blob/main/LICENSE).

Original application based on [Phixyn/react-todo-app](https://github.com/Phixyn/react-todo-app).
