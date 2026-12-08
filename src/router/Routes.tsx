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
import TrackLayout from "../layout/TrackLayout";
import TrackComp from "../pages/track-order/TrackComp";
import ShopNowLayout from "../layout/ShopNowLayout";
// import ShopNowComp from "../pages/shopnow/ShopNowComp";
import OrderLayout from "../layout/OrderLayout";
import OrderComp from "../pages/order/OrderComp";
import CustomizeLayout from "../layout/CustomizeLayout";
import CustomizeForYou from "../pages/customize/CustomizeForYou";
import AvailableLayout from "../layout/AvailableLayout";
import AvailableDesign from "../pages/available/AvailableDesign";

const HomeComp = lazy(()=> import("../pages/home/HomeComp"))
const ShopNowComp = lazy(()=> import("../pages/shopnow/ShopNowComp"))

export const element = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout />,
        children: [
            {
                index: true,
                element: <HomeComp />
            }
        ]
    },

        {
        path: "/track",
        element: <TrackLayout />,
        children: [
            {
                index: true,
                element: <TrackComp />
            }
        ]
    },
    {
        path: "/shop-now",
        element: <ShopNowLayout />,
        children: [
            {
                index: true,
                element: <ShopNowComp />
            }
        ]
    },
    {
        path: "/verify",
        element: <OrderLayout />,
        children: [
            {
                index: true,
                element: <OrderComp/>
            }
        ]
    },
    {
        path: "/customize",
        element: <CustomizeLayout />,
        children: [
            {
                index: true,
                element: <CustomizeForYou/>
            }
        ]
    },
    {
        path: "/available",
        element: <AvailableLayout />,
        children: [
            {
                index: true,
                element: <AvailableDesign/>
            }
        ]
    },

])
