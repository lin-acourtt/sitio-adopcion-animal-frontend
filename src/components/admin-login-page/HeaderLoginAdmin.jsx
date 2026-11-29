import React from 'react';

const HeaderLoginAdmin = () => {

    return (
        <header className="bg-bg-blue1 text-white min-w-full h-15 md:h-25 flex items-center px-5 caret-transparent">
            
            {/* Logo, always visible */}
            <div class="h-full rounded flex ">
                <img class="m-2 rounded-full border border-white border-2" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHp_DUEgcUbvU14JERMTHuK_FVAUChB92hsQ&s" ></img>     
            </div>

            <div className="block flex items-center md:justify-start justify-between m-5">
                <nav>
                    <ul className="flex space-x-4">
                        <>
                            <div className="rounded-md py-2 px-4 rounded
                            text-white font-caveatbrush text-[25px]">
                            
                                <lu>Acceso Administración</lu>
                            </div>
                        </>
                    </ul>
                </nav>
            </div>
            

        </header>
    )
}

export default HeaderLoginAdmin;