import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import HomeLayout from "../layout/HomeLayout";
import ContactLayout from "../layout/ContactLayout";
import ContactComp from "../pages/contact/ContactComp";
import AboutLayout from "../layout/AboutLayout";
import AboutComp from "../pages/about/AboutComp";

const HomeComp = lazy(() => import("../pages/home/HomeComp"));

export const element = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <HomeComp />,
      },
    ],
  },

  {
    path: "/contact",
    element: <ContactLayout />,
    children: [
      {
        index: true,
        element: <ContactComp />,
      },
    ],
  },

   {
    path: "/about",
    element: <AboutLayout />,
    children: [
      {
        index: true,
        element: <AboutComp />,
      },
    ],
  },
]);
