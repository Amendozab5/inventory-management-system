import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import CreateProductForm from './components/CreateProductForm'
import NavBar from "./components/NavBar";
import ProductList from "./components/ProductList";
import Products from "./components/Products";
import ProductDetail from "./components/ProductDetail";
import UpdateProductForm from './components/UpdateProductForm';

function App() {
  return (
    <Router>
      <div className="container">
        <NavBar />
        <hr />
        <Routes>
          <Route path="/new" element={<CreateProductForm />} />
          <Route path="/" element={<Products />}>
            <Route index element={<ProductList />} />
            <Route path=":id" element={<ProductDetail />} />
            <Route path=":id/edit" element={<UpdateProductForm />} />
          </Route>
          <Route path="*" element={<p>Page not found.</p>} />   {/* muestra page not found en rutas que no existen */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
