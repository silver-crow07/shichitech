import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { 
        path: "services", 
        lazy: () => import("./pages/Services").then((m) => ({ Component: m.Services })) 
      },
      { 
        path: "about", 
        lazy: () => import("./pages/About").then((m) => ({ Component: m.About })) 
      },
      { 
        path: "case-studies", 
        lazy: () => import("./pages/CaseStudies").then((m) => ({ Component: m.CaseStudies })) 
      },
      { 
        path: "blog", 
        lazy: () => import("./pages/Blog").then((m) => ({ Component: m.Blog })) 
      },
      { 
        path: "contact", 
        lazy: () => import("./pages/Contact").then((m) => ({ Component: m.Contact })) 
      },
    ],
  },
]);
