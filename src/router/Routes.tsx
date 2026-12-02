import { createBrowserRouter } from "react-router-dom";
import {lazy} from "react"
import HomeLayout from "../layout/HomeLayout";
import TrackLayout from "../layout/TrackLayout";
import TrackComp from "../pages/track-order/TrackComp";

const HomeComp = lazy(()=> import("../pages/home/HomeComp"))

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
    }
])