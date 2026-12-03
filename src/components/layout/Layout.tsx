import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './navbar';
import Footer from './Footer';
import ScrollToTop from '../utils/ScrollToTop';

const Layout: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="overflow-x-clip">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;