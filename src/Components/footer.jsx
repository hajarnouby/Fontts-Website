import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import './footer.css';
import logof from '../assets/images/logof.svg';

const IgIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LiIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const cols = [
  {
    id: 'designers',
    head: 'For Designers',
    links: [
      { label: 'Jobs', to: '/jobs' },
      { label: 'Urgent Money', to: '/jobs' },
      { label: 'My Portfolio', to: '/fonttsfamily' },
      { label: 'Skill Hub', to: '/learn' },
      { label: 'Fontts Family', to: '/fonttsfamily' },
      { label: 'Our Approach', to: '/ourapproach' },
    ]
  },
  {
    id: 'clients',
    head: 'For Clients',
    links: [
      { label: 'Post A Brief', to: '/jobs' },
      { label: 'Urgent Work', to: '/jobs' },
      { label: 'Find Designers', to: '/jobs' },
      { label: 'How Pricing Works', to: '/ourapproach' },
      { label: 'Trust & Safety', to: '/ourapproach' },
    ]
  },
  {
    id: 'company',
    head: 'Company',
    links: [
      { label: 'About Fontts', to: '/ourapproach' },
      { label: 'For Designers', to: '/jobs' },
      { label: 'For Clients', to: '/jobs' },
      { label: 'Our Approach', to: '/ourapproach' },
    ]
  },
];

const Footer = () => {
  const [lang, setLang] = useState('EN');
  const [openAcc, setOpenAcc] = useState(null);

  const toggleAcc = (id) => setOpenAcc(prev => prev === id ? null : id);

  return (
    <footer className="ft">
      <div className="ftinner">
        <div className="fttop">

          <div className="ftbrand">
            <img src={logof} alt="Fontts" className="ftlogo" />
            <p className="fttag s4">Every designer has their own font.</p>
            <div className="ftsoc">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="ftico"><IgIcon /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="ftico"><XIcon /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="ftico"><LiIcon /></a>
            </div>
          </div>

          {cols.map(col => (
            <div key={col.id} className="ftcol">
              <div className="ftcolhead" onClick={() => toggleAcc(col.id)}>
                <span className="fthead s2">{col.head}</span>
                <ChevronDown size={16} className={`ftarr ${openAcc === col.id ? 'ftarrup' : ''}`} />
              </div>
              <div className={`ftlinks ${openAcc === col.id ? 'ftopen' : ''}`}>
                {col.links.map(item => (
                  <Link key={item.label} to={item.to} className="ftlnk s4">{item.label}</Link>
                ))}
              </div>
            </div>
          ))}

        </div>

        <div className="ftbot">
          <p className="ftcopy s4">© 2025 Fontts. All rights reserved.</p>
          <div className="ftlang">
            <button className={`ftlbtn ${lang === 'EN' ? 'ftlact' : ''}`} onClick={() => setLang('EN')}>EN</button>
            <span className="ftlsep">|</span>
            <button className={`ftlbtn ${lang === 'AR' ? 'ftlact' : ''}`} onClick={() => setLang('AR')}>AR</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
