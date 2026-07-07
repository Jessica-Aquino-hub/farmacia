import { type ChangeEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { atualizar, buscar, cadastrar } from '../../../services/Services';
import type { Categoria } from '../../../models/Categoria';

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
  const [loading, setLoading] = useState<boolean>(false);

  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria);
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    });
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    if (id !== undefined) {
      try {
        await atualizar(`/categorias`, categoria, setCategoria);
        alert('Categoria atualizada com sucesso!');
        retornar();
      } catch (error) {
        alert('Erro ao atualizar a Categoria');
      }
    } else {
      try {
        await cadastrar(`/categorias`, categoria, setCategoria);
        alert('Categoria cadastrada com sucesso!');
        retornar();
      } catch (error) {
        alert('Erro ao cadastrar a Categoria');
      }
    }

    setLoading(false);
  }

  function retornar() {
    navigate('/categorias');
  }

  return (
    <div className="container flex flex-col mx-auto items-center justify-center flex-1 p-4 py-30">
      <h1 className="text-3xl font-bold text-center my-6 text-slate-800">
        {id !== undefined ? 'Editar Categoria' : 'Cadastrar Categoria'}
      </h1>

      <form className="flex flex-col w-full max-w-md gap-4 bg-white p-6 rounded-xl shadow-sm border border-slate-200 py-6" onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao" className="font-semibold text-slate-700">Descrição da Categoria</label>
          <input
  type="text"
  placeholder="antidepressivos"
  name="nome"
  className="border-2 border-slate-200 rounded-lg p-3 outline-none focus:border-blue-600 transition-colors"
  value={categoria.nome || ''} 
  onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
  required
/>
        </div>
        <button
          className="rounded-lg text-slate-100 bg-[#71e548] 
                    hover:bg-[#50d71e] w-full py-3 font-bold transition-colors cursor-pointer"
          type="submit"
        >
          {id !== undefined ? 'Atualizar' : 'Cadastrar'}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;