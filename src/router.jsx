import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import HomePage from "./pages/HomePage";
import StepperFormPage from "./pages/StepperFormPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "forms/:submissionId", element: <StepperFormPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
