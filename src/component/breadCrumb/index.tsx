import { Breadcrumb } from "antd";

export default function MyBreadcrumb() {
    return (
        <>
            <Breadcrumb
                items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
                style={{ margin: '16px 0' }}
            />
        </>
    )
}