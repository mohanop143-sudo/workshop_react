import React from 'react';

export default function WhyChooseUs() {
    const items = [
        {
            title: 'Expert Trainers',
            desc: 'Vetted instructors who bring deep practical domain experiences into the curricula.',
            iconBg: 'rgba(16, 185, 129, 0.1)',
            iconColor: '#10B981',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
            )
        },
        {
            title: 'Practical Sessions',
            desc: 'Skip standard slide decks. Learn by coding, designing, and compiling live scripts.',
            iconBg: 'rgba(16, 185, 129, 0.1)',
            iconColor: '#10B981',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polygon points="10 8 16 12 10 16 10 8"></polygon>
                </svg>
            )
        },
        {
            title: 'Certification',
            desc: 'Credential certificates shareable directly to LinkedIn profiles to impress recruiters.',
            iconBg: 'rgba(16, 185, 129, 0.1)',
            iconColor: '#10B981',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
            )
        },
        {
            title: 'Networking Opportunities',
            desc: 'Build relationships with peers, instructors, and hiring coordinators during live panels.',
            iconBg: 'rgba(16, 185, 129, 0.1)',
            iconColor: '#10B981',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            )
        },
        {
            title: 'Flexible Schedules',
            desc: 'Classes scheduled on weekends and evenings to align perfectly with your routines.',
            iconBg: 'rgba(16, 185, 129, 0.1)',
            iconColor: '#10B981',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
            )
        },
        {
            title: 'Career Guidance',
            desc: 'Resume critique, Github audits, and career navigation advice provided by panel leaders.',
            iconBg: 'rgba(16, 185, 129, 0.1)',
            iconColor: '#10B981',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
                </svg>
            )
        }
    ];

    return (
        <section id="why-choose-us" className="reveal active">
            <div className="section-title-wrapper">
                <span className="section-subtitle">Excellence Guaranteed</span>
                <h2 className="section-title">Why Choose Us</h2>
            </div>

            <div className="grid-3">
                {items.map((item, idx) => (
                    <div key={idx} className="glass-card">
                        <div className="card-icon-wrapper" style={{ backgroundColor: item.iconBg, color: item.iconColor }}>
                            {item.svg}
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
