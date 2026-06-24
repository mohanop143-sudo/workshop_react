import React from 'react';

export default function Workshops({ onSelectWorkshop }) {
    const list = [
        {
            title: 'Advanced Web Architectures with React',
            category: 'Web Development',
            categoryBg: 'rgba(79, 70, 229, 0.1)',
            categoryColor: 'var(--primary)',
            seats: 12,
            desc: 'Build performant UI architectures, modular states, responsive grid styles, and API integrations.'
        },
        {
            title: 'UI/UX Visual Design & Layout Systems',
            category: 'UI/UX Design',
            categoryBg: 'rgba(124, 58, 237, 0.1)',
            categoryColor: 'var(--accent)',
            seats: 8,
            desc: 'Master design methodologies in Figma, prototype flows, custom layouts, and accessibility guidelines.'
        },
        {
            title: 'AI-Powered Agentic Workflows with Python',
            category: 'Programming',
            categoryBg: 'rgba(16, 185, 129, 0.1)',
            categoryColor: '#10B981',
            seats: 15,
            desc: 'Design and implement autonomous AI agent scripts, function loops, and vector datastore systems.'
        }
    ];

    return (
        <section id="workshops" className="reveal active">
            <div className="section-title-wrapper">
                <span className="section-subtitle">Enroll Today</span>
                <h2 className="section-title">Upcoming Workshops</h2>
            </div>

            <div className="grid-3">
                {list.map((w, idx) => (
                    <div key={idx} className="workshop-card">
                        <div className="workshop-card-body">
                            <span className="hero-badge" style={{ alignSelf: 'flex-start', backgroundColor: w.categoryBg, color: w.categoryColor }}>
                                {w.category}
                            </span>
                            <h3 className="workshop-card-title">{w.title}</h3>
                            <div className="workshop-meta">
                                <div className="workshop-meta-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                        <line x1="16" y1="2" x2="16" y2="6"></line>
                                        <line x1="8" y1="2" x2="8" y2="6"></line>
                                        <line x1="3" y1="10" x2="21" y2="10"></line>
                                    </svg>
                                    <span>Flexible Dates</span>
                                </div>
                                <div className="workshop-meta-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                    </svg>
                                    <span className="seat-badge">{w.seats} Seats left</span>
                                </div>
                            </div>
                            <p className="workshop-card-desc">{w.desc}</p>
                        </div>
                        <div className="workshop-card-footer">
                            <button 
                                onClick={() => onSelectWorkshop(w.title)} 
                                className="btn btn-primary"
                            >
                                Register
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
