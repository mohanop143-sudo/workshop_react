import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ onOpenRegisterModal }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const navigate = useNavigate();
    const location = useLocation();

    // 1. Sticky Navbar on Scroll
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 40) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // 2. Body class sync for mobile menu open state
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }
        return () => document.body.classList.remove('menu-open');
    }, [isMobileMenuOpen]);

    // 3. Highlight Active Links on Scroll using IntersectionObserver
    useEffect(() => {
        if (location.pathname !== '/') return;

        const sections = document.querySelectorAll('section[id]');
        if (sections.length === 0) return;

        const observerOptions = {
            root: null,
            rootMargin: '-35% 0px -55% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.getAttribute('id'));
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));
        return () => {
            sections.forEach(section => observer.unobserve(section));
        };
    }, [location.pathname]);

    const handleAnchorClick = (e, targetId) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);

        if (targetId === 'register') {
            if (location.pathname === '/') {
                onOpenRegisterModal();
            } else {
                navigate('/#register');
            }
            return;
        }

        if (location.pathname === '/') {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        } else {
            navigate(`/#${targetId}`);
        }
    };

    return (
        <nav className={`app-navbar ${isScrolled || location.pathname === '/registrations' ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#hero" onClick={(e) => handleAnchorClick(e, 'hero')} className="nav-logo">
                    <img src="/assets/images/favicon.png" alt="EduRegistry Logo" style={{ height: '32px', width: '32px', objectFit: 'contain' }} />
                    <span className="nav-logo-text">EduRegistry</span>
                </a>
                
                <ul className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`} id="navMenu">
                    <li>
                        <a 
                            href="#hero" 
                            onClick={(e) => handleAnchorClick(e, 'hero')} 
                            className={`nav-link ${location.pathname === '/' && activeSection === 'hero' ? 'active' : ''}`}
                        >
                            Home
                        </a>
                    </li>
                    <li>
                        <a 
                            href="#about" 
                            onClick={(e) => handleAnchorClick(e, 'about')} 
                            className={`nav-link ${location.pathname === '/' && activeSection === 'about' ? 'active' : ''}`}
                        >
                            About
                        </a>
                    </li>
                    <li>
                        <a 
                            href="#workshops" 
                            onClick={(e) => handleAnchorClick(e, 'workshops')} 
                            className={`nav-link ${location.pathname === '/' && activeSection === 'workshops' ? 'active' : ''}`}
                        >
                            Workshops
                        </a>
                    </li>
                    <li>
                        <a 
                            href="#register" 
                            onClick={(e) => handleAnchorClick(e, 'register')} 
                            className="nav-link"
                        >
                            Register
                        </a>
                    </li>
                    <li>
                        <Link 
                            to="/registrations" 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`nav-link ${location.pathname === '/registrations' ? 'active' : ''}`}
                        >
                            Registrations
                        </Link>
                    </li>
                    <li>
                        <a 
                            href="#faq" 
                            onClick={(e) => handleAnchorClick(e, 'faq')} 
                            className={`nav-link ${location.pathname === '/' && activeSection === 'faq' ? 'active' : ''}`}
                        >
                            FAQ
                        </a>
                    </li>
                    <li>
                        <a 
                            href="#contact" 
                            onClick={(e) => handleAnchorClick(e, 'contact')} 
                            className={`nav-link ${location.pathname === '/' && activeSection === 'contact' ? 'active' : ''}`}
                        >
                            Contact
                        </a>
                    </li>
                    <li>
                        <a 
                            href="#register" 
                            onClick={(e) => handleAnchorClick(e, 'register')} 
                            className="nav-cta"
                        >
                            Register Now
                        </a>
                    </li>
                </ul>

                <button 
                    className={`nav-toggle ${isMobileMenuOpen ? 'open' : ''}`} 
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                    aria-label="Toggle Navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
