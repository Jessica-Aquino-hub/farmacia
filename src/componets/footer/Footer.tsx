function Footer() {

    let data = new Date().getFullYear()

    return (
        <>
            <div className="flex justify-center bg-[#50d71e]  text-white">
                <div className="container flex flex-col items-center py-4">
                    <p className='text-xl font-bold'>
                        Drogaria Já    
                        
                    </p> 
                    <p className="text-xl font-bold">Desenvolvida por Jessica Aquino</p>
                    <p className="text-xl font-bold">{data}</p>
                    
                </div>
            </div>
        </>
    )
}

export default Footer;