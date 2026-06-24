import React, { useState, useEffect } from 'react';

export default function Hero({ onOpenRegisterModal }) {
    const [activeSlide, setActiveSlide] = useState(0);
    const slides = [
        { src: '/assets/images/hero.png', alt: 'Tech Learning Workspace' },
        { src: '/assets/images/web.png', alt: 'Web Development Workspace' },
        { src: '/assets/images/design.png', alt: 'UI/UX Design Workspace' }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const scrollToSection = (targetId) => {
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
    };

    return (
        <section id="hero" className="hero-wrapper reveal active">
            <div className="hero-text">
                <span className="hero-badge">Upcoming Cohort Enrollment Open</span>
                <h1>Empowering Skills Through <span>Professional Workshops</span></h1>
                <p>Join industry-focused workshops designed to help students and professionals gain practical knowledge, improve technical skills, and accelerate their careers.</p>
                <div className="hero-actions">
                    <button onClick={onOpenRegisterModal} className="btn btn-primary btn-large">Register Now</button>
                    <button onClick={() => scrollToSection('workshops')} className="btn btn-secondary btn-large">Explore Workshops</button>
                </div>
            </div>
            
            <div className="hero-shapes">
                <div className="hero-illustration">
                    <div className="hero-slideshow">
                        {slides.map((slide, idx) => (
                            <div key={idx} className={`hero-slide ${idx === activeSlide ? 'active' : ''}`}>
                                <img src={slide.src} alt={slide.alt} className="hero-image-render" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="scroll-indicator" onClick={() => scrollToSection('about')}>
                <span>Scroll Down</span>
                <div className="mouse-icon">
                    <div className="mouse-wheel"></div>
                </div>
            </div>
        </section>
    );
}
