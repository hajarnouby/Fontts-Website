import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Search, Bell, MessageCircle } from 'lucide-react';
import './navdes.css';
import logoh from '../assets/images/logoh.svg';

const navItems = [
    { id: 'home',     label: 'Home',        to: '/' },
    { id: 'jobs',     label: 'Jobs',         to: '/jobs' },
    { id: 'approach', label: 'Our Approach', to: '/ourapproach' },
    {
        id: 'fonts', label: 'Fontts Family', to: '/fonttsfamily',
        dd: [
            { label: 'Serif',      to: '/fonttsfamily/serif' },
            { label: 'Sans-Serif', to: '/fonttsfamily/sans' },
            { label: 'Display',    to: '/fonttsfamily/display' },
            { label: 'Monospace',  to: '/fonttsfamily/mono' },
        ]
    },
    {
        id: 'learn', label: 'Learn', to: '/learn',
        dd: [
            { label: 'Tutorials', to: '/learn/tutorials' },
            { label: 'Blog',      to: '/learn/blog' },
            { label: 'Resources', to: '/learn/resources' },
            { label: 'Community', to: '/learn/community' },
        ]
    }
];

const NavDes = (props) => {
    const location = useLocation();
    const [openDd, setOpenDd]         = useState(null);
    const [menuOpen, setMenuOpen]     = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchVal, setSearchVal]   = useState('');
    const navRef    = useRef(null);
    const searchRef = useRef(null);

    const activeItem = navItems.find(item =>
        item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
    ) || navItems[0];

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

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') { setSearchOpen(false); setSearchVal(''); }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        if (searchOpen && searchRef.current) searchRef.current.focus();
    }, [searchOpen]);

    const toggleDd = (id) => setOpenDd(prev => prev === id ? null : id);

    return (
        <>
            {searchOpen && (
                <div className="navdessearchoverlay" onClick={() => { setSearchOpen(false); setSearchVal(''); }}>
                    <div className="navdessearchbox" onClick={e => e.stopPropagation()}>
                        <Search size={20} color="var(--D-grey)" />
                        <input
                            ref={searchRef}
                            className="navdessearchinput"
                            type="text"
                            placeholder="Search jobs, designers, portfolios..."
                            value={searchVal}
                            onChange={e => setSearchVal(e.target.value)}
                        />
                        {searchVal && (
                            <button className="navdessearchclear" onClick={() => setSearchVal('')}>
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>
            )}

            <nav className="navdes" ref={navRef}>
                <div className="navdesl">
                    <img src={logoh} alt="logo" className="navdeslogo" />

                    <div className="navdeslnks">
                        {navItems.map(item => (
                            <div key={item.id} className="navdesgrp">
                                <Link
                                    to={item.to}
                                    className={`navdeslnk ${activeItem.id === item.id ? 'navdesact' : ''}`}
                                    onClick={e => { if (item.dd) { e.preventDefault(); toggleDd(item.id); } }}
                                >
                                    {activeItem.id === item.id && <div className="navdesball" />}
                                    {item.label}
                                    {item.dd && <ChevronDown size={16} className={`navdesarr ${openDd === item.id ? 'navdesarrup' : ''}`} />}
                                </Link>

                                {item.dd && (
                                    <div className={`navdesdd ${openDd === item.id ? 'navdesddopen' : ''}`}>
                                        {item.dd.map(sub => (
                                            <Link key={sub.label} to={sub.to} className="navdesddi" onClick={() => setOpenDd(null)}>
                                                {sub.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="navdesr">
                    <div className="navdessearch" onClick={() => setSearchOpen(true)}>
                        <Search size={18} color="var(--White)" />
                        <p className="navdessearchtxt">Search</p>
                    </div>

                    <div className="navdesicons">
                        {props.urgentIcon
                            ? <img src={props.urgentIcon} alt="urgent" className="navdesico navdesicoimg" />
                            : null
                        }
                        <Bell size={22} color="var(--White)" className="navdesico" />
                        <Link to="/messages">
                            <MessageCircle
                                size={22}
                                color={location.pathname === '/messages' ? 'var(--Purple)' : 'var(--White)'}
                                className="navdesico"
                            />
                        </Link>
                    </div>

                    <div className="navdesavt">
                        <img src={props.avatar || logoh} alt="profile" />
                    </div>

                    <button className="navdesbrg" onClick={() => setMenuOpen(prev => !prev)}>
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                <div className={`navdesmob ${menuOpen ? 'navdesmobopen' : ''}`}>
                    {navItems.map(item => (
                        <div key={item.id} className="navdesmobitem">
                            <div className="navdesmobrow" onClick={() => item.dd && toggleDd(item.id + '-m')}>
                                <Link
                                    to={item.to}
                                    className={`navdesmoblnk ${activeItem.id === item.id ? 'navdesact' : ''}`}
                                    onClick={() => { if (!item.dd) setMenuOpen(false); }}
                                >
                                    {item.label}
                                </Link>
                                {item.dd && <ChevronDown size={16} className={`navdesarr ${openDd === item.id + '-m' ? 'navdesarrup' : ''}`} />}
                            </div>
                            {item.dd && openDd === item.id + '-m' && (
                                <div className="navdesmobdd">
                                    {item.dd.map(sub => (
                                        <Link key={sub.label} to={sub.to} className="navdesmobddi" onClick={() => { setOpenDd(null); setMenuOpen(false); }}>
                                            {sub.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </nav>
        </>
    );
}

export default NavDes;
