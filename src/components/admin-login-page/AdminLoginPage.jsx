/* Body of adoption page, contains the main content of the page */
import React from 'react'

import HeaderLoginAdmin from "./HeaderLoginAdmin.jsx";
import Body from "./Body.jsx";
import Footer from "../adoption-page/Footer.jsx";

const AdminLoginPage = () => {
  
    return (
        <>
            <div className="flex min-h-screen flex-col caret-transparent">
                <HeaderLoginAdmin />
                <Body />
                
                <Footer />

                
            </div>
            
        </>
        
    )
}

export default AdminLoginPage;