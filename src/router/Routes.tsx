import { createBrowserRouter } from "react-router-dom";
import {lazy} from "react"
import HomeLayout from "../layout/HomeLayout";
import ShopNowLayout from "../layout/ShopNowLayout";
// import ShopNowComp from "../pages/shopnow/ShopNowComp";
import OrderLayout from "../layout/OrderLayout";
import OrderComp from "../pages/order/OrderComp";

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
        path: "/shopnow",
        element: <ShopNowLayout />,
        children: [
            {
                index: true,
                element: <ShopNowComp />
            }
        ]
    },
    {
        path: "/order",
        element: <OrderLayout />,
        children: [
            {
                index: true,
                element: <OrderComp/>
            }
        ]
    },

])