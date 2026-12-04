import { Suspense, lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";

const UserPage = lazy(() => import("./pages/UserPage"));
const OrganizerPage = lazy(() => import("./pages/OrganizerPage"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const TrustPage = lazy(() => import("./pages/TrustPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const StudioPage = lazy(() => import("./pages/StudioPage"));

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<div className="v3-page" aria-busy="true" />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "beta", element: <Navigate to="/" replace /> },
      { path: "users", element: withSuspense(<UserPage />) },
      { path: "organizers", element: withSuspense(<OrganizerPage />) },
      { path: "how-it-works", element: withSuspense(<HowItWorksPage />) },
      { path: "trust", element: withSuspense(<TrustPage />) },
      { path: "studio", element: withSuspense(<StudioPage />) },
      { path: "contact", element: withSuspense(<ContactPage />) },
      { path: "privacy", element: withSuspense(<PrivacyPage />) },
      // Redirect old routes
      { path: "user", element: <Navigate to="/users" replace /> },
      { path: "organizer", element: <Navigate to="/organizers" replace /> },
      // Catch-all
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
