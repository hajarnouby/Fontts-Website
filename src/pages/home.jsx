import React, { useEffect, useState, useRef } from 'react';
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
import Curs from '../styles/cursor';


const Home = () => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const galleryRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.scrollY / scrollHeight) * 100;
            setScrollProgress(scrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove('anim-fadeInUp-gallery');
                        void entry.target.offsetWidth;
                        entry.target.classList.add('anim-fadeInUp-gallery');
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (galleryRef.current) {
            galleryRef.current.classList.add('anim-fadeInUp-gallery');
            observer.observe(galleryRef.current);
        }

        return () => {
            if (galleryRef.current) {
                observer.unobserve(galleryRef.current);
            }
        };
    }, []);
    return ( 
        <div className="home-wrapper">
            <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
<Helmet>
            <title>Fontts</title>
            <meta name="description" content="Find real design jobs faster with Fontts. Get paid securely, showcase your portfolio, and grow through real client work built for designers." />
            <meta name="keywords" content="freelancing, jobs design, designers" /> 
            <link rel="icon" type="image/x-icon" href={logo} />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
            <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet" />
            <link href="https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap" rel="stylesheet" />

             <Curs />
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
               <div className="hero-gallery row center" ref={galleryRef}>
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