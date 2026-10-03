import { lazy } from "react";
import Layout from "./App";
import HomePage from "./pages/HomePage"; // static import, taaki home ka content HTML mein aaye

const CourseDetails = lazy(() => import("./pages/CourseDetails"));
const ServiceDetails = lazy(() => import("./pages/ServiceDetails"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ReviewPage = lazy(() => import("./pages/ReviewPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const AdminBlogPage = lazy(() => import("./pages/AdminBlogPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Service pages ke slugs. Naya service add karo to yahan bhi add karna hai
// (ServiceDetails.jsx mein jo keys hain wahi).
const serviceSlugs = [
  "bridal-makeup-in-gaya",
  "engagement-makeup-in-gaya",
  "haldi-mehandi-makeup-in-gaya",
  "party-makeup-in-gaya",
  "photoshoot-makeup-in-gaya",
  "reception-makeup-in-gaya",
  "standard-pre-bridal-in-gaya",
  "premium-pre-bridal-in-gaya",
  "ultra-premium-pre-bridal-in-gaya",
];

export const routes = [
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      {
        path: "courses/:slug",
        Component: CourseDetails,
        // dynamic import, taaki coursesData main bundle mein na jaye
        getStaticPaths: async () => {
          const { courses } = await import("./constants/coursesData");
          return courses.map((c) => `courses/${c.slug}`);
        },
      },
      {
        path: "services/:slug",
        Component: ServiceDetails,
        getStaticPaths: () => serviceSlugs.map((s) => `services/${s}`),
      },
      { path: "gallery", Component: GalleryPage },
      { path: "write-review", Component: ReviewPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/:slug", Component: BlogPostPage },
      { path: "admin/blog", Component: AdminBlogPage },
      { path: "*", Component: NotFound },
    ],
  },
];