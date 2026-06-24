import React from 'react';

export default function About({ onOpenRegisterModal }) {
    return (
        <section id="about" className="reveal active">
            <div className="section-title-wrapper">
                <span className="section-subtitle">Our Mission</span>
                <h2 className="section-title">About Our Workshops</h2>
                <p style={{ maxWidth: '600px', margin: '1rem auto 0', color: 'var(--text-secondary)' }}>
                    Our institution organizes technical and professional development workshops conducted by experts. We bridge the gap between classroom theory and real-world practical delivery.
                </p>
            </div>

            {/* Visual About Banner Card */}
            <div className="about-banner-card">
                <div className="about-banner-text">
                    <h3>A Modern Ecosystem for Advanced Training</h3>
                    <p>EduRegistry delivers robust hands-on learning experiences designed to keep pace with rapid technological shifts. We design our training paths around contemporary industry software, micro-projects, and peer collaboration networks.</p>
                    <p>By enrolling in our cohorts, attendees gain access to live code reviews, expert mentorship channels, and dynamic verification materials that demonstrate clear skill acquisition to employers.</p>
                    <button 
                        onClick={onOpenRegisterModal} 
                        className="btn btn-primary" 
                        style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
                    >
                        Register For A Session
                    </button>
                </div>
                <div className="about-banner-visual">
                    <img src="/assets/images/hero.png" alt="EduRegistry Workshop Workspace" />
                </div>
            </div>

            <div className="grid-4">
                <div className="glass-card">
                    <div className="card-icon-wrapper">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                            <polyline points="2 17 12 22 22 17"></polyline>
                            <polyline points="2 12 12 17 22 12"></polyline>
                        </svg>
                    </div>
                    <h3>Hands-on Learning</h3>
                    <p>Learn by constructing real projects. Every session is integrated with practical labs.</p>
                </div>

                <div className="glass-card">
                    <div className="card-icon-wrapper">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                    </div>
                    <h3>Industry Experts</h3>
                    <p>Classes led by experienced professionals working at tier-1 tech firms.</p>
                </div>

                <div className="glass-card">
                    <div className="card-icon-wrapper">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                    </div>
                    <h3>Completion Certificates</h3>
                    <p>Earn verified credentials upon workshop completion to add to your resume.</p>
                </div>

                <div className="glass-card">
                    <div className="card-icon-wrapper">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                    </div>
                    <h3>Career Development</h3>
                    <p>Get exclusive access to direct networking circles and mentorship boards.</p>
                </div>
            </div>
        </section>
    );
}
