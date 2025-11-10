
import { Outlet } from "react-router";
import NavbarPage from "../navbar-01/navbar-01";
import FooterPage from "../ui/Footer";

function FontLayout() {
    return (
        <div className="flex flex-col min-h-screen">
            <NavbarPage />
            <div className="flex-1">
                <Outlet />
            </div>
            <FooterPage />
        </div>
    );
}

export default FontLayout;