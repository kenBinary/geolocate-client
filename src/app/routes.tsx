import { createBrowserRouter } from "react-router-dom";
import { AuthPage } from "../pages/AuthPage.tsx";
import { DashBoardPage } from "../pages/DashBoardPage.tsx";
import { ProtectedRoute } from "../components/ProtectedRoute.tsx";
import App from "./App.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <AuthPage />,
      },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <DashBoardPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
