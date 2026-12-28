import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import HomePage from "@/pages/Home/HomePage";
import NotFoundPage from "@/pages/NotFound/NotFoundPage";
import { navItems } from "./paths";

const home = <HomePage />;

/** Every menu path shows the same home page; `SectionScroller` moves to the right section. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {navItems.map(({ path }) => (
          <Route key={path} path={path} element={home} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
