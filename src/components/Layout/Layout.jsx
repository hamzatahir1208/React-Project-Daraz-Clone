import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

export default function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const pageClass = isHomePage ? "page-home" : "page-product";

  return (
    <div className={pageClass}>
      <Navbar isHomePage={isHomePage}/>
      <main>
        <Outlet />
      </main>
      <Footer isHomePage={isHomePage}/>
    </div>
  );
}
