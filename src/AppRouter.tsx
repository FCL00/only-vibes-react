import { Suspense } from "react";
import { BrowserRouter, useRoutes } from "react-router";
import { routes } from "@/routes/routes";

function RoutesWrapper() {
  return useRoutes(routes);
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <RoutesWrapper />
      </Suspense>
    </BrowserRouter>
  );
}
