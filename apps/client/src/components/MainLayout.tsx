
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './home/Footer';

const MainLayout: React.FC = () => {
    return (
        <div className="bg-background-dark text-white font-body min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
