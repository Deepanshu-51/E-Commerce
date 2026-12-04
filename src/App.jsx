import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/common/MainLayout';
import { Home } from './components/Home';
import { Products } from './components/Products';
import { Cart } from './components/Cart';
import { About } from './components/About';
import 'sweetalert2/src/sweetalert2.scss'
function App() {

  return (<>
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about-us" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </>);
}

export default App
