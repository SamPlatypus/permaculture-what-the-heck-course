import { createRootRoute, createRoute, createRouter, Outlet } from "@tanstack/react-router";
import { Layout, NotFoundBlock } from "@/components/layout";
import { GlossaryPage } from "@/pages/glossary";
import { HomePage } from "@/pages/home";
import { LessonPage } from "@/pages/lesson";
import { ModulePage } from "@/pages/module";
import { ProgressPage } from "@/pages/progress";
import { QuizPage } from "@/pages/quiz";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
  notFoundComponent: () => <NotFoundBlock what="page" />,
});

const routes = [
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/module/$moduleId", component: ModulePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/learn/$moduleId/$lessonId", component: LessonPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/quiz/$moduleId", component: QuizPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/glossary", component: GlossaryPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/progress", component: ProgressPage }),
] as const;

const routeTree = rootRoute.addChildren(routes);

export const router = createRouter({
  routeTree,
  // GitHub Pages serves the site from /<repo>/; Vite's BASE_URL carries that.
  basepath: import.meta.env.BASE_URL.replace(/\/+$/, "") || "/",
  scrollRestoration: true,
  defaultPreload: "intent",
  trailingSlash: "preserve",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
