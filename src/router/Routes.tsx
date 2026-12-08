import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import HomeLayout from "../layout/HomeLayout";
import ContactLayout from "../layout/ContactLayout";
import AboutLayout from "../layout/AboutLayout";
import TrackLayout from "../layout/TrackLayout";
import ShopNowLayout from "../layout/ShopNowLayout";
import OrderLayout from "../layout/OrderLayout";
import CustomizeLayout from "../layout/CustomizeLayout";
import AvailableLayout from "../layout/AvailableLayout";

const HomeComp = lazy(()=> import("../pages/home/HomeComp"))
const ShopNowComp = lazy(()=> import("../pages/shopnow/ShopNowComp"))
const ContactComp = lazy(()=> import("../pages/contact/ContactComp"))
const AboutComp = lazy(()=> import("../pages/about/AboutComp"))
const ShopNowComp = lazy(()=> import("../pages/track-order/TrackComp"))
const OrderComp = lazy(()=> import("../pages/order/OrderComp"))
const CustomizeForYou = lazy(()=> import("../pages/customize/CustomizeForYou"))
const AvailableDesign = lazy(()=> import("../pages/available/AvailableDesign"))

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

])
