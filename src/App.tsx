import { useSelector } from "react-redux";
import router from "./router";
import { RouterProvider } from "react-router-dom";

function App() {
    const menuList = useSelector((state) => state.auth.menuList)
    // todo
    menuList.m
    return (
        <>
            <RouterProvider router={router}>
                <App />
            </RouterProvider>

        </>
    )
}

export default App
