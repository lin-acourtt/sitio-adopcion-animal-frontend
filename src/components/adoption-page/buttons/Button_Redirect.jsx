import React from 'react';
import { Link } from "react-router";

const Button_Redirect = ({ label, url }) => {
    return (
        <>
        {/* Botón de redirección */}
            <Link to={url} >
                <button className="bg-teal-400 hover:bg-bg-pink1 cursor-pointer text-custom-text-color px-4 py-2 rounded hover:bg-pink-primary hover:text-white hover:font-bold transition duration-300">{label}</button>
            </Link>
        </>
    );
}

export default Button_Redirect;