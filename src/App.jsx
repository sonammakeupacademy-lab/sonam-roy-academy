import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import StickyNavbar from "./components/navbar/StickyNavbar";
import Footer from "./components/footer/Footer";
import FloatingActions from "./components/common/FloatingActions";
import ScrollRestoration from "./components/layout/ScrollRestoration";

export default function App() {
  return (
    <>
      <ScrollRestoration />
      <StickyNavbar />

      <main className="pt-[56px] sm:pt-[64px]">
        <Suspense
          fallback={
            <div className="py-20 flex justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#b48a45] border-t-transparent" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <FloatingActions />
      <Footer />
    </>
  );
}