import { Outlet } from "react-router-dom";
import Footer from "../pages/Shared/Footer/Footer";
import NavBar from "../pages/Shared/NavBar/NavBar";

const Main = () => {
    return (
        <div className="pt-16">
            <NavBar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Main;