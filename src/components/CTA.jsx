import React from 'react';

export default function CTA({ onOpenRegisterModal }) {
    return (
        <section className="reveal active">
            <div className="cta-banner">
                <h2>Ready to Enhance Your Skills?</h2>
                <p>Join our upcoming professional development workshops, connect with leading experts, and start accelerating your learning journey today.</p>
                <button 
                    onClick={onOpenRegisterModal} 
                    className="btn btn-primary btn-large" 
                    style={{ backgroundColor: '#ffffff', color: '#0F172A', boxShadow: '0 4px 14px rgba(255, 255, 255, 0.15)' }}
                >
                    Register Now
                </button>
            </div>
        </section>
    );
}
