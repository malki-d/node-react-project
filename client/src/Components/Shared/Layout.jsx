import { Outlet } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"
import { Button } from 'primereact/button';
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"


const Layout = () => {
        const navigate = useNavigate()
        const { role } = useSelector((state) => state.auth)

    return (
        <div style={{ position: 'relative' }}>
            <Header />
            <Outlet />
            <Footer />
            {role==="Admin"?<Button onClick={()=>{navigate("/crud")}} title="הגדרות" icon="pi pi-spin pi-cog" severity="warning" aria-label="Notification" style={{ position: "fixed", bottom: "200px", zIndex: 7000 }} />:<></>}
        </div>
    )
}
export default Layout