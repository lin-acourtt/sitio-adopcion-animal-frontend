/* Body of adoption page, contains the main content of the page */
import React from 'react'

import HeaderAdmin from "./HeaderAdmin.jsx";
import Body from "./Body.jsx";
import Footer from "../adoption-page/Footer.jsx";

const AdminPage = () => {
  
    return (
        <>
            <div className="flex min-h-screen flex-col caret-transparent">
                <HeaderAdmin />
                <Body />
                
                <Footer />

                
            </div>
            
        </>
        
    )
}

export default AdminPage;