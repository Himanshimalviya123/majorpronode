import { Outlet } from "react-router-dom";
import Topmenu from "./components/topmenu";

const Layout=()=>{
    return(
        <>
        <Topmenu/>
        <Outlet/>
        
        </>
    )
}
export default Layout;