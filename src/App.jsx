
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components';
import Home from './pages/Home/Home';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import { ROUTES } from './constants';
import { AuthProvider } from './context';
import './App.css';
import "./assets/css/fonts.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path={ROUTES.HOME} element={<Layout />}>
            <Route index element={<Home />} />
            <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
