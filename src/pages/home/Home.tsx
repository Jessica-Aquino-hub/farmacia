import { Link } from "react-router-dom"

function Home() {
    return (
        <>
            <div className="bg-[#50d71e] flex justify-center">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-bold'>
                            Bem Vindo à Famácia Droga Já!
                        </h2>
                        <p className='text-xl'>
                            Verde para a sua saúde, prontidão para a sua vida!
                        </p>

                        <div className="flex justify-around gap-4">
                            <div className='rounded text-white
                                            border-white border-solid border-1 py-2 px-4'
                            >
                                <Link to='/categorias' className=' text-2xl font-bold'>Ir para Categorias</Link>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <img 
                            src="https://img.magnific.com/vetores-gratis/ilustracao-do-conceito-de-farmacia_1284-11599.jpg?semt=ais_hybrid&w=740&q=80"
                            alt="Imagem Página Home"
                            className='w-2/3 rounded-md'
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home