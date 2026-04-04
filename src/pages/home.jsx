import React, { useEffect, useState } from 'react';
import Navbar from '../Components/nav';
import { Helmet } from "react-helmet";
import { Link } from 'react-router-dom';
import './home.css'; 
import logo from '../assets/images/logow.svg';
import img1 from '../assets/images/img1.svg'; 
import img2 from '../assets/images/img2.svg'; 
import img3 from '../assets/images/img3.svg'; 
import img4 from '../assets/images/img4.svg'; 
import img5 from '../assets/images/img5.svg';
import AnimatedStats from '../Components/AnimatedStats';

const Home = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.scrollY / scrollHeight) * 100;
            setScrollProgress(scrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return ( 
        <div className="home-wrapper">
            <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
            <Helmet>
                <title>Fontts</title>
                <link rel="icon" type="image/x-icon" href={logo} />
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Kalam:wght@700&display=swap" rel="stylesheet" />
            </Helmet>



            <Navbar />

            <main className="hero-section col center">
                <div className="hero-text text-center col center">
                    <h1 className="s1 hero-title">
                        FONTTS IS WHERE<br />
                        CLIENTS <span className="highlight-red f2">HIRE</span> FAST AND<br />
                        DESIGNERS <span className="highlight-purple f2">EARN</span> FASTER
                    </h1>
                </div>

                <div className="hero-actions row center">
                    <Link to="/login" replace><button className="btn-primary row center s2">
                        ← I'm a Designer
                    </button></Link>
                    <button className="btn-secondary row center s2">
                        I'm a Client →
                    </button>
                </div>
               <div className="hero-gallery row center anim-fadeInUp-gallery">
                    <div className="gallery-img-wrapper pos-outer"><img src={img1} alt="" /></div>
                    <div className="gallery-img-wrapper pos-inner"><img src={img2} alt="" /></div>
                    <div className="gallery-img-wrapper pos-center"><img src={img3} alt="" /></div>
                    <div className="gallery-img-wrapper pos-inner"><img src={img4} alt="" /></div>
                    <div className="gallery-img-wrapper pos-outer"><img src={img5} alt="" /></div>
                </div>
            </main>
            <AnimatedStats />
        </div>
    );
}

export default Home;