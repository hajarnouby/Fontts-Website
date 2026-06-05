import React, { useEffect, useState, useRef } from 'react';
import Navbar from '../Components/nav';
import Label from '../Components/Label';
import AnimatedStats from '../Components/AnimatedStats';
import Curs from '../styles/cursor';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Handshake, LayoutTemplate, BadgeDollarSign, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import './home.css';
import '../files/animations.css';
import logo       from '../assets/images/logow.svg';
import bgdecor    from '../assets/images/bgdecor.svg';
import vertline   from '../assets/images/vertline.svg';
import undln1     from '../assets/images/undln.gif';
import hiregif    from '../assets/images/hiregif.gif';
import darrowSvg  from '../assets/images/darrow.svg';
import darrowGif  from '../assets/images/darrow.gif';
import carrowSvg  from '../assets/images/carrow.svg';
import carrowGif  from '../assets/images/carrow.gif';
import nom1       from '../assets/images/nom1.svg';
import nom2       from '../assets/images/nom2.svg';
import nom3       from '../assets/images/nom3.svg';
import vec34      from '../assets/images/vec34.svg';
import vec31      from '../assets/images/vec31.svg';
import vec32      from '../assets/images/vec32.svg';
import watchimg   from '../assets/images/watchimg.svg';
import phone1     from '../assets/images/img1.svg';
import phone2     from '../assets/images/img2.svg';
import phone3     from '../assets/images/img3.svg';
import phone4     from '../assets/images/img4.svg';
import phone5     from '../assets/images/img5.svg';
import awardModel from '../assets/D3/award.glb';

const appCards = [
  { icon: <Handshake size={48} color="#A020F0" />,       title: 'Real-Time Designer Matching',  desc: 'Post a brief. Receive proposals. Hire within hours.' },
  { icon: <LayoutTemplate size={48} color="#A020F0" />,  title: 'Adaptive Portfolio',           desc: '3D models, brand identities, UX case studies, motion reels — every discipline displayed the way it was built to be seen' },
  { icon: <BadgeDollarSign size={48} color="#A020F0" />, title: 'Milestone-Protected Payments', desc: 'Your money only moves when the work is approved.' },
];

const nominees = [
  { img: nom1, name: 'Karim Ahmed',  role: 'UX/UI Designer' },
  { img: nom2, name: 'Gamila Awad',  role: 'Graphic Designer' },
  { img: nom3, name: 'John Micheal', role: 'Industrial Designer' },
];

const revdata = [
  { init: 'KM', name: 'Karim M.', role: 'Junior Designer', text: '"I landed my first real branding project in 4 days. Fontts is the only platform that actually moves fast."' },
  { init: 'SA', name: 'Sara A.',  role: 'UX Designer',     text: '"The checkpoint system means I always get paid. No more chasing clients."' },
  { init: 'OT', name: 'Omar T.', role: 'Motion Designer',  text: '"Sold a premade logo through Urgent Money while I was sleeping. Actual magic."' },
];

const circleText = 'Learn ✦ Earn ✦ Improve ✦ We make sure you become a better designer ✦ ';
const whytitle   = 'But!..WHY ';

const HoverArrow = ({ staticSrc, gifSrc, flip, active }) => {
  const gifRef = useRef(null);

  useEffect(() => {
    if (active && gifRef.current) {
      const s = gifRef.current.src;
      gifRef.current.src = '';
      requestAnimationFrame(() => { gifRef.current.src = s; });
    }
  }, [active]);

  return (
    <span className="hoverArrow">
      <img src={staticSrc} alt="" className={`arrowImg ${active ? 'arrowHide' : ''}`} style={flip ? { transform: 'scaleX(-1)' } : {}} />
      <img ref={gifRef} src={gifSrc} alt="" className={`arrowImg arrowGif ${active ? '' : 'arrowHide'}`} />
    </span>
  );
};

const useReveal = (ref) => {
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => { if (ref.current) obs.unobserve(ref.current); };
  }, []);
};

const Home = () => {
  const [revPage, setRevPage]       = useState(0);
  const [whyIdx, setWhyIdx]         = useState(0);
  const [typingActive, setTypingActive] = useState(false);
  const [desHovered, setDesHovered] = useState(false);
  const [cliHovered, setCliHovered] = useState(false);

  const galleryRef  = useRef(null);
  const cardRefs    = useRef([]);
  const approachRef = useRef(null);
  const nomRef      = useRef(null);
  const revRef      = useRef(null);
  const revTitRef   = useRef(null);

  useReveal(approachRef);
  useReveal(nomRef);
  useReveal(revRef);

  useEffect(() => {
    const script = document.createElement('script');
    script.type  = 'module';
    script.src   = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
    document.head.appendChild(script);
    return () => { if (document.head.contains(script)) document.head.removeChild(script); };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('slidein'), i * 130);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    cardRefs.current.forEach(el => { if (el) obs.observe(el); });
    return () => cardRefs.current.forEach(el => { if (el) obs.unobserve(el); });
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('anim-fadeInUp-gallery');
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (galleryRef.current) obs.observe(galleryRef.current);
    return () => { if (galleryRef.current) obs.unobserve(galleryRef.current); };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTypingActive(true);
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );
    if (revTitRef.current) obs.observe(revTitRef.current);
    return () => { if (revTitRef.current) obs.unobserve(revTitRef.current); };
  }, []);

  useEffect(() => {
    if (!typingActive) return;
    if (whyIdx < whytitle.length) {
      const t = setTimeout(() => setWhyIdx(i => i + 1), 80);
      return () => clearTimeout(t);
    }
  }, [whyIdx, typingActive]);

  const totalPages = Math.ceil(revdata.length / 3);
  const visRevs    = revdata.slice(revPage * 3, revPage * 3 + 3);

  return (
    <div className="homewrap">

      <Helmet>
        <title>Fontts</title>
        <meta name="description" content="Find real design jobs faster with Fontts." />
        <link rel="icon" type="image/x-icon" href={logo} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap" rel="stylesheet" />
        <Curs />
      </Helmet>

      <Navbar />

      <main className="hero">
        <img src={bgdecor}  className="herobg"  alt="" />
        <img src={vertline} className="herovert" alt="" />

        <div className="herotxt col center">
          <div className="herotitrow">FONTTS IS WHERE</div>
          <div className="herotitrow">
            <span className="herowt">CLIENTS </span>
            <span className="hirewrap">
              <img src={hiregif} className="hiregif" alt="" />
              <span className="herokalam rase">HIRE</span>
            </span>
            <span className="herowt"> FAST AND</span>
          </div>
          <div className="herotitrow">
            <span className="herowt">DESIGNERS </span>
            <span className="earnwrap">
              <span className="herokalam purp">EARN</span>
              <span className="earnlines">
                <img src={undln1} className="earnline" alt="" />
                <img src={undln1} className="earnline" alt="" />
              </span>
            </span>
            <span className="herowt"> FASTER</span>
          </div>
        </div>

        <div className="herobtns row center">
          <Link to="/login">
            <button className="hbtndes row center" onMouseEnter={() => setDesHovered(true)} onMouseLeave={() => setDesHovered(false)}>
              <HoverArrow staticSrc={darrowSvg} gifSrc={darrowGif} flip active={desHovered} />
              I'm a Designer
            </button>
          </Link>
          <button className="hbtncli row center" onMouseEnter={() => setCliHovered(true)} onMouseLeave={() => setCliHovered(false)}>
            I'm a Client
            <HoverArrow staticSrc={carrowSvg} gifSrc={carrowGif} active={cliHovered} />
          </button>
        </div>

        <div className="herogal row center" ref={galleryRef}>
          <div className="galframe galf1"><img src={phone1} alt="" /></div>
          <div className="galframe galf2"><img src={phone2} alt="" /></div>
          <div className="galframe galf3"><img src={phone3} alt="" /></div>
          <div className="galframe galf4"><img src={phone4} alt="" /></div>
          <div className="galframe galf5"><img src={phone5} alt="" /></div>
        </div>
      </main>

      <AnimatedStats />

      <section className="approachsec reveal" ref={approachRef}>
        {/* <img src={vec34} className="appvec" alt="" /> */}
        <div className="appl col">
          <span className="apptag">✦ Why we're the best?</span>
          <h2 className="apptit">
            <span className="whit s1">OUR </span>
            <span className="purp appcaveat">APPROACH </span>
          </h2>
          <p className="appdesc s4">Fontts was built for the junior designer who is ready but keeps getting overlooked — and for the client who is tired of slow platforms and unreliable results.</p>
          <button className="appbtn">Curious? Learn More</button>
        </div>
        <div className="appr col">
          {appCards.map((c, i) => (
            <div key={i} className="appcard" ref={el => cardRefs.current[i] = el}>
              <div className="appcardico">{c.icon}</div>
              <p className="appcardtit s2">{c.title}</p>
              <p className="appcardesc s4">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="nomsec reveal" ref={nomRef}>
        <img src={vec31} className="nomvec" alt="" />
        <h2 className="nomtit">
          <span className="whit s1">OUR </span>
          <span className="purp appcaveat">NOMINEES </span>
        </h2>
        <div className="nominner row">
          <div className="nom3d">
            <model-viewer
              src={awardModel}
              auto-rotate
              camera-controls
              min-camera-orbit="auto 90deg auto"
              max-camera-orbit="auto 90deg auto"
              style={{ width: '100%', height: '100%', background: 'transparent' }}
            />
          </div>
          <div className="nomcards row">
            {nominees.map((n, i) => (
              <div key={i} className="nomcard col center">
                <img src={n.img} alt={n.name} className="nomimg" />
                <p className="nomname s2">{n.name}</p>
                <Label text={n.role} />
              </div>
            ))}
          </div>
        </div>
        <button className="nombtn">All Nominees</button>
      </section>

      <section className="revsec reveal" ref={revRef}>
        <img src={vec32} className="revvec" alt="" />

        <h2 className="revtit s1" ref={revTitRef}>
          {whytitle.slice(0, whyIdx)}
          <span className="appcaveat purp">US?</span>
          <span className="revtitcaret" />
        </h2>

        <div className="revrow row center">
          <button className="revarrow" onClick={() => setRevPage(p => (p - 1 + totalPages) % totalPages)}>
            <ChevronLeft size={24} color="var(--White)" />
          </button>

          <div className="revcards row">
            {visRevs.map((r, i) => (
              <div key={i} className="revcard col">
                <div className="revtop row">
                  <div className="revavt center">{r.init}</div>
                  <div className="revinfo col">
                    <span className="revname s2">{r.name}</span>
                    <Label text={r.role} />
                  </div>
                </div>
                <div className="revstars row">
                  {[0,1,2,3,4].map(s => <Star key={s} size={18} color="#F59E0B" fill="#F59E0B" />)}
                </div>
                <p className="revtext s4">{r.text}</p>
                <p className="revvia">via Fontts</p>
              </div>
            ))}
          </div>

          <button className="revarrow" onClick={() => setRevPage(p => (p + 1) % totalPages)}>
            <ChevronRight size={24} color="var(--White)" />
          </button>
        </div>

        <div className="revcirc">
          <svg viewBox="0 0 200 200" width="150" height="150" className="circspin">
            <defs>
              <path id="cp" d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0" />
            </defs>
            <text fontSize="10.5" fill="var(--Purple)" fontFamily="Poppins,sans-serif">
              <textPath href="#cp">{circleText}</textPath>
            </text>
          </svg>
        </div>

        <div className="watchsec">
          <img src={watchimg} alt="Apple Watch" className="watchimg" />
          <div className="watchcopy col">
            <h2 className="watchhead s1 whit">Control Everything From Your Wrist!</h2>
            <p className="s4 whit">Stay connected using our smartwatch</p>
            <button className="watchbtn row center">
              Try on Watch
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
