import { QueryClient } from "@tanstack/react-query";
import { createRouter, createBrowserHistory, createMemoryHistory } from "@tanstack/react-router";
import { parseHref } from "@tanstack/history";
import { routeTree } from "./routeTree.gen";

function createAppHistory() {
  if (typeof window === "undefined") {
    return createMemoryHistory({ initialEntries: ["/"] });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tenantPath = (window as any).__TENANT_PATH__;

  if (tenantPath) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const baseUrl = (window as any).__TSS_SERVER_BASE_URL__ || "https://speisely.de";

    // Extract base tenant path (e.g., /restaurant/schnitzel-schmiede)
    const parts = tenantPath.split("/");
    const baseTenantPath = parts.length >= 3 ? `/${parts[1]}/${parts[2]}` : tenantPath;
    const canonicalBase = baseUrl
      .replace("://www.speisely.de", "://speisely.de")
      .replace(/\/+$/, "");

    const history = createBrowserHistory({
      parseLocation: () => {
        let path = window.location.pathname;
        if (path === "/") {
          path = baseTenantPath;
        } else if (
          !path.startsWith("/restaurant/") &&
          !path.startsWith("/catering/") &&
          !path.startsWith("/planner/")
        ) {
          path = `${baseTenantPath}${path}`;
        }
        return parseHref(
          path + window.location.search + window.location.hash,
          window.history.state,
        );
      },
      createHref: (path: string) => {
        const pathOnly = path.split(/[?#]/)[0];
        const suffix = path.slice(pathOnly.length);
        if (pathOnly === baseTenantPath || pathOnly === "/") {
          return `/${suffix}`;
        }
        if (pathOnly.startsWith(`${baseTenantPath}/`)) {
          const sub = pathOnly.slice(baseTenantPath.length) || "/";
          return `${sub}${suffix}`;
        }
        if (pathOnly === "/links" || pathOnly === "/links/") {
          return path;
        }
        if (path.startsWith("/") && !path.startsWith("//")) {
          const normalized =
            pathOnly === "/instant-order" || pathOnly === "/instant-order/"
              ? `/restaurants${suffix}`
              : path;
          return `${canonicalBase}${normalized}`;
        }
        return path;
      },
    });

    // Intercept push/replace to redirect off-tenant navigations
    // to the main marketplace domain instead of rendering them
    // within the partner's subdomain.
    const origPush = history.push.bind(history);
    const origReplace = history.replace.bind(history);

    const guardNav = (path: string) => {
      // Extract just the pathname (path may include ?search and #hash)
      const pathname = path.split("?")[0].split("#")[0];
      if (pathname !== baseTenantPath && !pathname.startsWith(`${baseTenantPath}/`)) {
        window.location.href = baseUrl + path;
        return true; // blocked
      }
      return false;
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    history.push = (path: string, state?: any, opts?: any) => {
      if (!guardNav(path)) origPush(path, state, opts);
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    history.replace = (path: string, state?: any, opts?: any) => {
      if (!guardNav(path)) origReplace(path, state, opts);
    };

    return history;
  }

  return createBrowserHistory();
}

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
        staleTime: 5 * 60 * 1000, // 5 minutes — prevents redundant refetches on tab switches & component mounts
        gcTime: 10 * 60 * 1000, // 10 minutes — keep inactive cache in memory longer
      },
    },
  });

  const router = createRouter({
    routeTree,
    history: createAppHistory(),
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 30000,
  });

  return router;
};
