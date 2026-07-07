import { useNavigate, useParams } from "react-router-dom";
import type { Categoria } from "../../../models/Categoria";
import { useEffect, useState } from "react";
import { buscar, deletar } from "../../../services/Services";

function DeletarCategoria() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

    async function buscarPorId(id: string) {
        await buscar(`/categorias/${id}`, setCategoria);
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    async function deletarCategoria() {

        try {
            await deletar(`/categorias/${id}`);
            alert('Categoria apagada com sucesso!');
            retornar();
        } catch (error) {
            alert('Erro ao apagar a categoria.');
        }

    }

    function retornar() {
        navigate('/categorias');
    }

    return (
        <div className='container w-1/3 mx-auto'>
            <h1 className='text-4xl text-center my-4'>Deletar Categoria</h1>
            <p className='text-center font-semibold mb-4 pb-15'>
                Você tem certeza de que deseja apagar a categoria a seguir?</p>
            <div className='border flex flex-col rounded-2xl overflow-hidden justify-between '>
                <header
                    className='py-2 px-6 bg-[#50d71e] text-white font-bold text-2xl'>
                    Categoria
                </header>
                <p className='p-8 text-3xl bg-slate-200 h-full'>{categoria.nome}</p>
                <div className="flex">
                    <button
                        className='text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2' onClick={retornar}>
                        Não
                    </button>
                    <button
                        className='w-full text-slate-100  bg-[#71e548] 
                    hover:bg-[#50d71e] flex items-center justify-center'onClick={deletarCategoria}>
                        sim
                    </button>
                </div>
            </div>
        </div>
    )
}
export default DeletarCategoria;