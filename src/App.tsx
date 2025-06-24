import { useSelector } from "react-redux";
import { router } from "./router";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { generateRoute } from "./utils/generateRoute";
import { useEffect } from "react";

function App() {
    const { menuList } = useSelector((state: any) => state.authSlice)
    console.log(menuList);

    useEffect(() => {
        const routeList = generateRoute(menuList)
        const newRouters = createBrowserRouter(routeList)
        const myRoutes = Array.isArray(router) ? [...router] : [router];
        myRoutes[0].children = newRouters;
        myRoutes[0].children[0].index = true;
        const aaa = createBrowserRouter(myRoutes)
    })
    return (
        <>
            <RouterProvider router={router}>
                <App />
            </RouterProvider>

        </>
    )
}

export default App
