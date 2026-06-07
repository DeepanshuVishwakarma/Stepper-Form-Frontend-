# Stepper Form — Frontend

A React-based frontend application for a configurable multi-step (stepper) form system. The application dynamically renders form steps and fields based on configuration received from the backend, allowing new forms to be introduced without frontend code changes.

Users can:

- Create new form submissions
- Fill and edit form steps dynamically
- Save progress as drafts
- Resume previously saved submissions
- Complete form submissions after validation
- Track progress across steps
- View submission status and history
- Receive warnings for unsaved changes
- Toggle between light and dark themes

## Features

- Dynamic form rendering from backend configuration
- Multi-step navigation with progress tracking
- Field-level validation
- Draft persistence and resume functionality
- Submission status management (Draft / Completed)
- Unsaved changes detection
- Responsive UI
- Dark mode support

## Tech Stack

### Core

- React 18
- Vite

### Routing

- React Router DOM v6

### State Management

- Redux Toolkit

### Forms & Validation

- React Hook Form

### Styling

- Tailwind CSS

### API Communication

- Axios
- Custom `useHttp` Hook

### Development Tools

- ESLint
- Prettier

## Architecture

The frontend is completely configuration-driven. Form templates, steps, field types, validation rules, and options are provided by the backend, enabling the UI to dynamically render different forms without requiring frontend modifications.

Supported field types:

- Text
- Select
- Radio

Supported capabilities:

- Required field validation
- Dynamic option rendering
- Step-based progress tracking
- Draft saving and restoration
- Submission completion workflow

## Installation

Clone the repository and install dependencies:

```bash

cd frontend
npm install
```

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:5000
```

### Production

For production deployments, update the value to your deployed backend URL:

```env
VITE_API_BASE_URL= ....
```

## Running the Application

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Backend Requirement

Ensure the backend server is running and accessible through the URL specified in `VITE_API_BASE_URL` before starting the frontend application.
