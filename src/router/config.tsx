import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import LegalPage from "../pages/legal/LegalPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  { path: "/privacidad", element: <LegalPage documentId="privacy" /> },
  { path: "/cookies", element: <LegalPage documentId="cookies" /> },
  { path: "/terminos-de-uso", element: <LegalPage documentId="terms" /> },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
