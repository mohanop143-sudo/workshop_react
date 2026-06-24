import React, { useState, useEffect, useRef } from 'react';

function AnimateNumber({ target, suffix = '' }) {
    const [current, setCurrent] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const [entry] = entries;
            if (entry.isIntersecting && !hasAnimated) {
                setHasAnimated(true);
                triggerAnimation();
            }
        }, { threshold: 0.5 });

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => {
            if (elementRef.current) {
                observer.unobserve(elementRef.current);
            }
        };
    }, [hasAnimated, target]);

    const triggerAnimation = () => {
        const duration = 1500; // 1.5 seconds
        const start = performance.now();

        const update = (timestamp) => {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing: easeOutQuad
            const easeProgress = progress * (2 - progress);
            
            const value = Math.floor(easeProgress * target);
            setCurrent(value);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                setCurrent(target);
            }
        };

        requestAnimationFrame(update);
    };

    return (
        <span ref={elementRef} className="stat-number">
            {current}{suffix}
        </span>
    );
}

export default function Stats() {
    return (
        <section id="statistics" className="reveal active">
            <div className="stats-banner">
                <div className="stat-item">
                    <AnimateNumber target={500} suffix="+" />
                    <span className="stat-label">Students Trained</span>
                </div>
                <div className="stat-item">
                    <AnimateNumber target={50} suffix="+" />
                    <span className="stat-label">Workshops Conducted</span>
                </div>
                <div className="stat-item">
                    <AnimateNumber target={20} suffix="+" />
                    <span className="stat-label">Industry Experts</span>
                </div>
                <div className="stat-item">
                    <AnimateNumber target={95} suffix="%" />
                    <span className="stat-label">Satisfaction Rate</span>
                </div>
            </div>
        </section>
    );
}
