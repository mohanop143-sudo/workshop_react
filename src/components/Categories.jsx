import React from 'react';

export default function Categories() {
    const items = [
        {
            title: 'Web Development',
            desc: 'Master modern web engineering including React layout styling, CSS grids, and server integrations.',
            iconBg: 'rgba(124, 58, 237, 0.1)',
            iconColor: '#7C3AED',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
            )
        },
        {
            title: 'Python Programming',
            desc: 'Learn core syntax, data structures, automation utilities, and artificial intelligence APIs.',
            iconBg: 'rgba(124, 58, 237, 0.1)',
            iconColor: '#7C3AED',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
            )
        },
        {
            title: 'UI/UX Design',
            desc: 'Design stunning graphical layouts, build visual design components, and perform user research tests.',
            iconBg: 'rgba(124, 58, 237, 0.1)',
            iconColor: '#7C3AED',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"></path>
                </svg>
            )
        },
        {
            title: 'Data Analytics',
            desc: 'Process analytical datasets, generate charts, and uncover business models using SQL and pandas.',
            iconBg: 'rgba(124, 58, 237, 0.1)',
            iconColor: '#7C3AED',
            svg: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10"></line>
                    <line x1="12" y1="20" x2="12" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
            )
        }
    ];

    return (
        <section id="categories" className="reveal active">
            <div className="section-title-wrapper">
                <span className="section-subtitle">Diverse Pathways</span>
                <h2 className="section-title">Workshop Categories</h2>
            </div>

            <div className="grid-4">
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
