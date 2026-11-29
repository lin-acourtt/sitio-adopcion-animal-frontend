/* Body of adoption page, contains the main content of the page */
import React from 'react'

import HeaderAdmin from "../admin-page/HeaderAdmin.jsx";
import Body from "./Body.jsx";
import Footer from "../adoption-page/Footer.jsx";

import { useParams } from "react-router";

const AdminEditAnimalPage = () => {

    const { id } = useParams();
  
    return (
        <>
            <div className="flex min-h-screen flex-col caret-transparent">
                <HeaderAdmin />
                {/* key: si cambia el ID, el Body se reinicia con la nueva mascota */}
                <Body key={id} animalID={id} />
                
                <Footer />

                
            </div>
            
        </>
        
    )
}

export default AdminEditAnimalPage;