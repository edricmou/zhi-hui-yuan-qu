
import React, { useEffect, useState } from "react";
import { Menu } from 'antd';
import iconList from "./iconList";
import Logo from '../../assets/logo.png'
import { getMenu } from "../../api/users"
import "./index.scss";
import { useDispatch } from "react-redux";
import { setRouterMenuList } from "../../store/reducer/authSlice";

interface MenuItem {
    key: string,
    icon?: React.ReactNode,
    label: string,
    children?: Array<MenuItem>
}

interface MenuItemFromData {
    key: string,
    icon?: string,
    label: string,
    children?: Array<MenuItemFromData>
}


export default function MyMenu() {
    const dispatch = useDispatch()
    const [menuList, setMenuList] = useState(Array<MenuItem>());

    useEffect(() => {
        configMenu()
    }, [menuList])

    const configMenu = async () => {
        const { data } = await getMenu()
        const menuList = convertToMenuItem(data)
        setMenuList(menuList)
        dispatch(setRouterMenuList(menuList))
    }

    const convertToMenuItem = (data: Array<MenuItemFromData>): Array<MenuItem> => {
        return data.map((item: MenuItemFromData): MenuItem => {
            return {
                key: item.key,
                icon: item.icon ? iconList[item.icon] : undefined,
                label: item.label,
                children: item.children ? convertToMenuItem(item.children) : undefined
            }
        })
    }

    return (
        <div >
            <div className="logo">
                <img src={Logo} width={18} />
                <h1>智慧园区管理平台</h1>
            </div>
            <Menu
                defaultSelectedKeys={['1']}
                defaultOpenKeys={['sub1']}
                mode="inline"
                theme="dark"
                items={menuList}
            />
        </div>
    );
}