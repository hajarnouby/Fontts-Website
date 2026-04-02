import React, { Component } from 'react';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Error from './pages/error';
import Home from './pages/home';
const Routeapp = () => {
    return ( 
        <BrowserRouter>
        <Routes>
        <Route path="/" element={<Home />} />
        






            <Route path="*" element={<Error />} />
        </Routes>
        </BrowserRouter>
     );
}
 
export default Routeapp;