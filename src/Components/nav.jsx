import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import './nav.css';
import logoh from '../assets/images/logoh.svg';

const navItems = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'jobs', label: 'Jobs', to: '/jobs' },
  { id: 'approach', label: 'Our Approach', to: '/ourapproach' },
  {
    id: 'fonts', label: 'Fonts Family', to: '/fonttsfamily',
    dd: [
      { label: 'Serif', to: '/fonttsfamily/serif' },
      { label: 'Sans-Serif', to: '/fonttsfamily/sans' },
      { label: 'Display', to: '/fonttsfamily/display' },
      { label: 'Monospace', to: '/fonttsfamily/mono' },
    ]
  },
  {
    id: 'learn', label: 'Learn', to: '/learn',
    dd: [
      { label: 'Tutorials', to: '/learn/tutorials' },
      { label: 'Blog', to: '/learn/blog' },
      { label: 'Resources', to: '/learn/resources' },
      { label: 'Community', to: '/learn/community' },
    ]
  }
];

const Navbar = () => {
  const location = useLocation();
  const [ballLeft, setBallLeft] = useState(0);
  const [ballVisible, setBallVisible] = useState(false);
  const [openDd, setOpenDd] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const linksWrapRef = useRef(null);
  const linkRefs = useRef({});
  const navRef = useRef(null);

  const activeItem = navItems.find(item =>
    item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
  ) || navItems[0];

  const updateBall = (id) => {
    const el = linkRefs.current[id];
    const wrap = linksWrapRef.current;
    if (!el || !wrap) return;
    const elRect = el.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    setBallLeft(elRect.left - wrapRect.left + 10);
    setBallVisible(true);
  };

  useEffect(() => { updateBall(activeItem.id); }, [activeItem.id]);

  useEffect(() => {
    const onResize = () => updateBall(activeItem.id);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeItem.id]);

  useEffect(() => {
    const onClickOut = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDd(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOut);
    return () => document.removeEventListener('mousedown', onClickOut);
  }, []);

  const toggleDd = (id) => setOpenDd(prev => prev === id ? null : id);

  return (
    <nav className="nav" ref={navRef}>
      <div className="nav-l">
        <img src={logoh} alt="logo" />

        <div className="lnk-wrap" ref={linksWrapRef}>
          <span className="ball" style={{ left: `${ballLeft}px`, opacity: ballVisible ? 1 : 0 }} />

          {navItems.map(item => (
            <div key={item.id} className="lnk-grp">
              <Link
                to={item.to}
                ref={el => { if (el) linkRefs.current[item.id] = el; }}
                className={`lnk ${activeItem.id === item.id ? 'act' : ''}`}
                onClick={e => { if (item.dd) { e.preventDefault(); toggleDd(item.id); } }}
              >
                {item.label}
                {item.dd && <ChevronDown size={16} className={`arr ${openDd === item.id ? 'arr-up' : ''}`} />}
              </Link>

              {item.dd && (
                <div className={`dd ${openDd === item.id ? 'dd-open' : ''}`}>
                  {item.dd.map(sub => (
                    <Link key={sub.label} to={sub.to} className="dd-item" onClick={() => setOpenDd(null)}>
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="nav-r">
        <button type="button" className="btn btn-log s3">Log In</button>
        <button type="button" className="btn btn-sig s3">Sign Up</button>
        <button className="brg" onClick={() => setMenuOpen(prev => !prev)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`mob-menu ${menuOpen ? 'mob-open' : ''}`}>
        {navItems.map(item => (
          <div key={item.id} className="mob-item">
            <div className="mob-row" onClick={() => item.dd && toggleDd(item.id + '-m')}>
              <Link
                to={item.to}
                className={`mob-lnk ${activeItem.id === item.id ? 'act' : ''}`}
                onClick={() => { if (!item.dd) setMenuOpen(false); }}
              >
                {item.label}
              </Link>
              {item.dd && <ChevronDown size={16} className={`arr ${openDd === item.id + '-m' ? 'arr-up' : ''}`} />}
            </div>

            {item.dd && openDd === item.id + '-m' && (
              <div className="mob-dd">
                {item.dd.map(sub => (
                  <Link key={sub.label} to={sub.to} className="mob-dd-item" onClick={() => { setOpenDd(null); setMenuOpen(false); }}>
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mob-btns">
          <button type="button" className="btn btn-log s3">Log In</button>
          <button type="button" className="btn btn-sig s3">Sign Up</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
