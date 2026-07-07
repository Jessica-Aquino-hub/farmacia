import { useEffect, useState } from "react";
import CardCategoria from "../cardcategoria/CardCategoria";
import { useNavigate } from "react-router-dom";
import type {Categoria} from "../../../models/Categoria";
import { buscar} from "../../../services/Services";

function ListaCategoria() {
    const navigate = useNavigate();

    const [categoria, setCategorias] = useState<Categoria[]>([])

    useEffect(() => {
        buscarTemas()
    }, [categoria.length])

    async function buscarTemas() {
        try {

            await buscar ('/categorias', setCategorias)
        } catch (error: any) {
            if (error.toString().includes('404')) {
                <span>
                    Bad request
                </span>
            }
        }
    }
    return (
        <>
            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">

                    {(categoria.length === 0) && (
                        <span className="text-3xl text-center my-8">
                            Nenhuma Categoria foi encontrada!
                        </span>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 
                                    lg:grid-cols-3 gap-8">
                        {
                            categoria.map((categoria) => (
                                <CardCategoria key={categoria.id} categoria={categoria} />
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    )
}
export default ListaCategoria;