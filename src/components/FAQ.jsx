import React, { useState, useRef } from 'react';

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState(null);
    const contentRefs = useRef([]);

    const faqItems = [
        {
            q: 'How do I register for a workshop?',
            a: 'To register, simply select a workshop category, click on the **Register** button under any course card, or scroll to the **Workshop Registration** section. Follow the step-by-step indicators to enter your details and secure your enrollment.'
        },
        {
            q: 'Will I receive a completion certificate?',
            a: 'Yes! Every participant who attends the scheduled training hours and completes the practical hands-on projects will receive a verified **Workshop Completion Certificate** from our institution, shareable directly on LinkedIn.'
        },
        {
            q: 'Can I register for multiple workshops?',
            a: 'Absolutely. You can enroll in as many workshops as you wish, provided their schedules do not overlap. The registration validator permits the same email to register for multiple distinct courses, though it blocks duplicate enrollments to the exact same workshop.'
        },
        {
            q: 'How will I receive updates after registration?',
            a: 'Upon successful registration, you will get an instant confirmation screen with a unique Reference ID. In a production system, automated emails are triggered; for this frontend-only portal, you can download a text file receipt of your credentials on Step 3 of the form.'
        }
    ];

    const toggleAccordion = (idx) => {
        if (activeIndex === idx) {
            setActiveIndex(null);
        } else {
            setActiveIndex(idx);
        }
    };

    return (
        <section id="faq" className="reveal active">
            <div className="section-title-wrapper">
                <span className="section-subtitle">FAQ</span>
                <h2 className="section-title">Frequently Asked Questions</h2>
            </div>

            <div className="faq-accordion">
                {faqItems.map((item, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                        <div key={idx} className={`accordion-item ${isActive ? 'active' : ''}`}>
                            <button className="accordion-header" onClick={() => toggleAccordion(idx)}>
                                <span>{item.q}</span>
                                <svg 
                                    className="accordion-icon" 
                                    style={{ transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }} 
                                    width="20" 
                                    height="20" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2.5" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                >
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </button>
                            <div 
                                ref={(el) => (contentRefs.current[idx] = el)}
                                className="accordion-content"
                                style={{ 
                                    maxHeight: isActive ? `${contentRefs.current[idx]?.scrollHeight}px` : '0px',
                                    transition: 'max-height 0.3s ease-out'
                                }}
                            >
                                <div className="accordion-content-inner">
                                    {item.a}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
