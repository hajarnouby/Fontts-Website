import React, { Component } from 'react';
import { Link, useLocation } from 'react-router-dom';
import "./nav.css";
import '../pages/home.css';
import logoh from '../assets/images/logoh.svg';

const navItems = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'jobs', label: 'Jobs', to: '/jobs' },
  { id: 'approach', label: 'Our Approach', to: '/approach' },
  { id: 'fonts', label: 'Fonts Family', to: '/fontsfamily', hasDropdown: true },
  { id: 'learn', label: 'Learn', to: '/learn', hasDropdown: true }
];

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    className="arrow-svg"
  >
    <path d="M11.6248 14.9128C11.5081 14.8708 11.3998 14.7998 11.2998 14.6998L6.6998 10.0998C6.51647 9.91647 6.4248 9.68314 6.4248 9.3998C6.4248 9.11647 6.51647 8.88314 6.6998 8.6998C6.88314 8.51647 7.11647 8.4248 7.3998 8.4248C7.68314 8.4248 7.91647 8.51647 8.0998 8.6998L11.9998 12.5998L15.8998 8.6998C16.0831 8.51647 16.3165 8.4248 16.5998 8.4248C16.8831 8.4248 17.1165 8.51647 17.2998 8.6998C17.4831 8.88314 17.5748 9.11647 17.5748 9.3998C17.5748 9.68314 17.4831 9.91647 17.2998 10.0998L12.6998 14.6998C12.5998 14.7998 12.4915 14.8708 12.3748 14.9128C12.2581 14.9548 12.1331 14.9755 11.9998 14.9748C11.8665 14.9741 11.7415 14.9535 11.6248 14.9128Z" fill="#F5F5F5"/>
  </svg>
);

const Navbar = () => {
  void Component;

  const location = useLocation();
  const [ballLeft, setBallLeft] = React.useState(0);
  const [ballVisible, setBallVisible] = React.useState(false);

  const linksWrapRef = React.useRef(null);
  const linkRefs = React.useRef({});

  const activeItem =
    navItems.find((item) =>
      item.to === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(item.to)
    ) || navItems[0];

  const updateBallPosition = (id) => {
    const linkEl = linkRefs.current[id];
    const wrapEl = linksWrapRef.current;

    if (!linkEl || !wrapEl) return;

    const linkRect = linkEl.getBoundingClientRect();
    const wrapRect = wrapEl.getBoundingClientRect();

    const left = linkRect.left - wrapRect.left + 10;
    setBallLeft(left);
    setBallVisible(true);
  };

  React.useEffect(() => {
    updateBallPosition(activeItem.id);
  }, [activeItem.id]);

  React.useEffect(() => {
    const onResize = () => updateBallPosition(activeItem.id);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeItem.id]);

  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <img src={logoh} alt="logo" />

          <div className="links-wrap" ref={linksWrapRef}>
            <span
              className="active-ball"
              style={{ left: `${ballLeft}px`, opacity: ballVisible ? 1 : 0 }}
            />

            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                ref={(el) => {
                  if (el) linkRefs.current[item.id] = el;
                }}
                className={`nav-link ${activeItem.id === item.id ? 'is-active' : ''}`}
              >
                {item.label}
                {item.hasDropdown ? <ArrowIcon /> : null}
              </Link>
            ))}
          </div>
        </div>

        <div className="nav-right">
          <button type="button" className="btn btn-login">Login In</button>
          <button type="button" className="btn btn-signup">Sign Up</button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
