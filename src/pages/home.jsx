import React, { Component } from 'react';
import Navbar from '../Components/nav';
import { Helmet } from "react-helmet";
import './home.css'
import logo from '../assets/images/logow.svg';
const Home = () => {
    return ( 
    <>
    <body>
        
    <Helmet>
     <title>Fontts </title>
     <meta name="description" content="Find real design jobs faster with Fontts. Get paid securely, showcase your portfolio, and grow through real client work built for designers." />
     <meta name="keywords" content="freelancing, jobs design, designers" /> 
    <link rel="icon" type="image/x-icon" href={logo}></link>
     {/* Poppins */}
     <link rel="preconnect" href="https://fonts.googleapis.com"></link>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet"></link>
   {/* Kalam Font */}
   <link rel="preconnect" href="https://fonts.googleapis.com"></link>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
    <link href="https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet"></link>
   
   </Helmet>
        <Navbar />
        {/* add code here */}
    </body>
        </>
     );
    }
export default Home;