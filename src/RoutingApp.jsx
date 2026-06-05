import React, { useState, useEffect } from 'react';
import { Routes, Route, BrowserRouter, useLocation } from "react-router-dom";
import Error from './pages/error';
import Home from './pages/home';
import Jobs from './pages/jobs';
import Learn from './pages/learn';
import Family from './pages/family';
import Appro from './pages/approach';
import Preloader from './Components/Preloader';
import Footer from './Components/footer';
import Portfolio from './pages/portfolio';
import Messages from './pages/messages';

const RouteContent = () => {
    const [isLoading, setIsLoading] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <>
            <Preloader isLoading={isLoading} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/ourapproach" element={<Appro />} />
                <Route path="/fonttsfamily" element={<Family />} />
                <Route path="/fonttsfamily/serif" element={<Family />} />
                <Route path="/fonttsfamily/sans" element={<Family />} />
                <Route path="/fonttsfamily/display" element={<Family />} />
                <Route path="/fonttsfamily/mono" element={<Family />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/tutorials" element={<Learn />} />
                <Route path="/learn/blog" element={<Learn />} />
                <Route path="/learn/resources" element={<Learn />} />
                <Route path="/learn/community" element={<Learn />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="*" element={<Error />} />
            </Routes>
            {location.pathname !== '/portfolio' && location.pathname !== '/messages' && <Footer />}
        </>
    );
};

const Routeapp = () => {
    return ( 
        <BrowserRouter>
            <RouteContent />
        </BrowserRouter>
     );
}
 
export default Routeapp;