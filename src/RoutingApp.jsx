import React, { Component } from 'react';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Error from './pages/error';
import Home from './pages/home';
import Jobs from './pages/jobs';
import Learn from './pages/learn';
import Family from './pages/family';
import Appro from './pages/approach';
const Routeapp = () => {
    return ( 
        <BrowserRouter>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/ourapproach" element={<Appro />} />
        <Route path="/fonttsfamily" element={<Family />} />
        <Route path="/learn" element={<Learn />} />
        


            <Route path="*" element={<Error />} />
        </Routes>
        </BrowserRouter>
     );
}
 
export default Routeapp;