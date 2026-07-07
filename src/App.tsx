import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '../src/pages/home/Home';
import Footer from './componets/footer/Footer';
import Navbar from './componets/navbar/Navbar';
import ListaCategoria from './componets/categoria/listacategoria/ListaCategoria';
import FormCategoria from './componets/categoria/formcategoria/FormCategoria';
import DeletarCategoria from './componets/categoria/deletarcategoria/DeletarCategoria';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className='min-h-[80vh]'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/home' element={<Home />} />
            <Route path="/categorias" element={<ListaCategoria />} />
            <Route path="/cadastrarcategoria" element={<FormCategoria />} />
            <Route path="/editarcategoria/:id" element={<FormCategoria />} />
            <Route path="/deletarcategoria/:id" element={<DeletarCategoria/>} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;