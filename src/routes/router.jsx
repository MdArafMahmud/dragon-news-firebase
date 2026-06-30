import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import CategoryNews from "../pages/CategoryNews";
import Home from "../pages/Home";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children:[
            {
                path:"",
                element: <Home></Home>,
            },

              {
                path:"/category/:id",
                element: <CategoryNews></CategoryNews>,
                loader: () => fetch("/news.json")
            },
        ],
    },

    {
        path: "/auth",
        element: <h3>authentication layout</h3>,
    },

    {
        path: "/news",
        element: <h2>news layout</h2>,
    },

    {
        path: "/*",
        element: <h1>"error 404"</h1>
    }
])

export default router;