import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Footer({ onOpenRegisterModal }) {
    const location = useLocation();
    const navigate = useNavigate();

    const handleAnchorClick = (e, targetId) => {
        e.preventDefault();
        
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
        <footer className="app-footer">
            <div className="footer-links-grid">
                <div className="footer-brand-column">
                    <a href="#hero" onClick={(e) => handleAnchorClick(e, 'hero')} className="nav-logo" style={{ marginBottom: '1rem', alignItems: 'center', display: 'inline-flex', gap: '0.5rem' }}>
                        <img src="/assets/images/favicon.png" alt="EduRegistry Logo" style={{ height: '24px', width: '24px', objectFit: 'contain' }} />
                        <span className="nav-logo-text" style={{ fontSize: '1.1rem' }}>EduRegistry</span>
                    </a>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '240px' }}>
                        Providing premium educational training blocks to shape tomorrow's technical architects.
                    </p>
                </div>
                
                <div className="footer-column">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#hero" onClick={(e) => handleAnchorClick(e, 'hero')}>Home</a></li>
                        <li><a href="#about" onClick={(e) => handleAnchorClick(e, 'about')}>About Us</a></li>
                        <li><a href="#workshops" onClick={(e) => handleAnchorClick(e, 'workshops')}>Workshops</a></li>
                        <li><a href="#register" onClick={(e) => handleAnchorClick(e, 'register')}>Register Now</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Workshops</h4>
                    <ul>
                        <li><a href="#workshops" onClick={(e) => handleAnchorClick(e, 'workshops')}>Web Development</a></li>
                        <li><a href="#workshops" onClick={(e) => handleAnchorClick(e, 'workshops')}>UI/UX Design</a></li>
                        <li><a href="#workshops" onClick={(e) => handleAnchorClick(e, 'workshops')}>Python AI</a></li>
                        <li><a href="#workshops" onClick={(e) => handleAnchorClick(e, 'workshops')}>Cloud Systems</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Contact Info</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <span>📍 Tech City, US</span>
                        <span>📞 +1 (555) 800-PORTAL</span>
                        <span>✉️ support@eduregistry.org</span>
                    </p>
                </div>
            </div>
            
            <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '2.5rem', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <p>&copy; 2026 Institute for Advanced Learning. All rights reserved.</p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
                    <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
}
