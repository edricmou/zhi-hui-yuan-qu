import type { RouteObject } from "react-router-dom"
import { componentMap } from "../router/routerMap"

interface MenuType {
    key: string,
    icon?: React.ReactNode,
    label: string,
    children?: Array<MenuType>
}

export function generateRoute(menuList: Array<MenuType>): Array<RouteObject> {
    return menuList.map((item: MenuType) => {
        const routeObj: RouteObject = {
            path: item.key,
            element: item.children ? null : componentMap[item.key],
        }
        if (item.children) {
            routeObj.children = generateRoute(item.children)
        }
        return routeObj;
    })
}