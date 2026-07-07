import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '../src/pages/home/Home';
import Footer from './componets/footer/Footer';
import Navbar from './componets/navbar/Navbar';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className='min-h-[80vh]'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/home' element={<Home />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;