import { Link } from "react-router-dom";
function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4
            			   bg-[#50d71e] text-white'>

                <div className="container flex justify-between mx-8 font-bold text-2xl">
                      <Link to='/home' className="text-2xl font-bold">Droga Já</Link>
                    
                    <div className='flex gap-4'>
                        <Link to='/categoria' className="text-2xl font-bold">Categorias</Link>
                        
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar;