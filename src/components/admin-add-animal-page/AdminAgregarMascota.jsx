import HeaderAdmin from "../admin-page/HeaderAdmin.jsx";
import Body from "./Body.jsx";
import Footer from "../adoption-page/Footer.jsx";

const AdminAgregarMascota = () => {

    return (
        <>
            <div className="flex min-h-screen flex-col">
                <HeaderAdmin />
                <Body />
                <Footer />
            </div>
        </>
    )
}

export default AdminAgregarMascota;
