import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import CustomCursor from '../ui/CustomCursor';
import ScrollToTop from '../ui/ScrollToTop';

const PublicLayout = () => {
  return (
    <div className="app public-page ">
      <CustomCursor />
      <Navbar />
      
      <main className="main min-h-dvh">
        <Outlet />
      </main>

      <ScrollToTop />
    </div>  
  );
};

export default PublicLayout;
