import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

export default function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    if (isHomePage) {
      document.body.classList.add("page-home");
      document.body.classList.remove("page-product");
    } else {
      document.body.classList.add("page-product");
      document.body.classList.remove("page-home");
    }
  }, [isHomePage]);

  return (
    <>
      <Navbar isHomePage={isHomePage}/>
      <main>
        <Outlet />
      </main>
      <Footer isHomePage={isHomePage}/>
    </>
  );
}
