import React, { useEffect } from 'react';
import RegistrationForm from './RegistrationForm';

export default function RegisterModal({ isOpen, onClose, selectedWorkshop }) {
    
    // Manage document body class for scroll lock
    useEffect(() => {
        if (isOpen) {
            document.body.classList.add('modal-open');
        } else {
            document.body.classList.remove('modal-open');
        }
        return () => document.body.classList.remove('modal-open');
    }, [isOpen]);

    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            onClose();
        }
    };

    return (
        <div className="modal-overlay open" style={{ display: 'flex' }} onClick={handleOverlayClick}>
            <div className="modal-container">
                <button className="modal-close" onClick={onClose} aria-label="Close Modal">&times;</button>
                <RegistrationForm initialWorkshop={selectedWorkshop} onClose={onClose} />
            </div>
        </div>
    );
}
