
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components';
import Home from './pages/Home/Home';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import { HOME_ROUTE, PRODUCT_DETAIL_ROUTE } from './constants';
import { AuthProvider } from './context';
import './App.css';
import "./assets/css/fonts.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path={HOME_ROUTE} element={<Layout />}>
            <Route index element={<Home />} />
            <Route path={PRODUCT_DETAIL_ROUTE} element={<ProductDetail />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
