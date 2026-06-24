import React, { useState, useContext, useEffect } from 'react';
import { RegistryContext } from '../context/RegistryContext';
import { 
    validateName, 
    validateEmail, 
    validatePhone, 
    validateInstitution,
    validateWorkshop, 
    validateDate, 
    checkDuplicate 
} from '../utils/validation';
import { downloadPDF } from '../utils/pdf';
import { formatDate } from '../utils/date';

export default function RegistrationForm({ initialWorkshop, onClose }) {
    const { participants, addParticipant } = useContext(RegistryContext);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        institution: '',
        workshop: initialWorkshop || '',
        date: '',
        notes: ''
    });
    
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [registeredUser, setRegisteredUser] = useState(null);

    // Sync initial workshop from prop changes
    useEffect(() => {
        if (initialWorkshop) {
            setFormData(prev => ({ ...prev, workshop: initialWorkshop }));
            // Clear validation error on workshop if set
            setErrors(prev => ({ ...prev, workshop: '' }));
        }
    }, [initialWorkshop]);

    const generateReferenceId = (dateString) => {
        const year = dateString ? dateString.split('-')[0] : new Date().getFullYear();
        const count = participants.length + 1;
        const paddedCount = String(count).padStart(3, '0');
        return `WS-${year}-${paddedCount}`;
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        
        // Live validation check (if touched)
        if (touched[field]) {
            const validator = getValidator(field);
            if (validator) {
                const res = validator(value);
                setErrors(prev => ({ ...prev, [field]: res.isValid ? '' : res.message }));
            }
        }
    };

    const handleInputBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }));
        const validator = getValidator(field);
        if (validator) {
            const res = validator(formData[field]);
            // Do not show errors on empty text inputs unless blurred with text, except for select/date
            if (!res.isValid) {
                if (formData[field].trim() !== '' || field === 'workshop' || field === 'date') {
                    setErrors(prev => ({ ...prev, [field]: res.message }));
                }
            } else {
                setErrors(prev => ({ ...prev, [field]: '' }));
            }
        }
    };

    const getValidator = (field) => {
        switch (field) {
            case 'name': return validateName;
            case 'email': return validateEmail;
            case 'phone': return validatePhone;
            case 'institution': return validateInstitution;
            case 'workshop': return validateWorkshop;
            case 'date': return validateDate;
            default: return null;
        }
    };

    const handleNextStep = () => {
        const nameRes = validateName(formData.name);
        const emailRes = validateEmail(formData.email);
        const phoneRes = validatePhone(formData.phone);
        const instRes = validateInstitution(formData.institution);

        const newErrors = {
            name: nameRes.isValid ? '' : nameRes.message,
            email: emailRes.isValid ? '' : emailRes.message,
            phone: phoneRes.isValid ? '' : phoneRes.message,
            institution: instRes.isValid ? '' : instRes.message
        };

        setErrors(prev => ({ ...prev, ...newErrors }));
        setTouched({ name: true, email: true, phone: true, institution: true });

        const isStep1Valid = nameRes.isValid && emailRes.isValid && phoneRes.isValid && instRes.isValid;
        if (isStep1Valid) {
            setStep(2);
        }
    };

    const handlePrevStep = () => {
        setStep(1);
    };

    const handleReset = () => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            institution: '',
            workshop: initialWorkshop || '',
            date: '',
            notes: ''
        });
        setErrors({});
        setTouched({});
        setStep(1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const workshopRes = validateWorkshop(formData.workshop);
        const dateRes = validateDate(formData.date);

        const newErrors = {
            workshop: workshopRes.isValid ? '' : workshopRes.message,
            date: dateRes.isValid ? '' : dateRes.message
        };

        setErrors(prev => ({ ...prev, ...newErrors }));
        setTouched(prev => ({ ...prev, workshop: true, date: true }));

        if (!workshopRes.isValid || !dateRes.isValid) return;

        // Check duplicate
        const duplicateRes = checkDuplicate(formData.email, formData.workshop, participants);
        if (!duplicateRes.isValid) {
            setErrors(prev => ({
                ...prev,
                email: duplicateRes.message,
                workshop: duplicateRes.message
            }));
            // Transition back to step 1 to highlight duplicate email error
            setStep(1);
            return;
        }

        const refId = generateReferenceId(formData.date);
        const participantData = {
            ...formData,
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            institution: formData.institution.trim(),
            notes: formData.notes.trim(),
            referenceId: refId
        };

        const added = addParticipant(participantData);
        setRegisteredUser(added);
        setStep(3);
    };

    const handleRegisterAnother = () => {
        handleReset();
        setRegisteredUser(null);
    };

    return (
        <section id="register" className="form-card">
            <div className="card-header" style={{ border: 'none', margin: '0', padding: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src="/assets/images/favicon.png" alt="EduRegistry Icon" style={{ height: '40px', width: '40px', objectFit: 'contain' }} />
                <div>
                    <h2 style={{ margin: '0', fontSize: '1.5rem', color: 'var(--text-primary)' }}>Workshop Registration</h2>
                    <p style={{ fontSize: '0.9rem', margin: '0.25rem 0 0 0', color: 'var(--text-secondary)' }}>Complete your registration in just a few quick steps.</p>
                </div>
            </div>

            {/* Multi-step Indicator bar */}
            <div className="step-indicator-wrapper">
                <div className={`step-indicator ${step === 1 ? 'active' : step > 1 ? 'completed' : ''}`} data-step-indicator="1">
                    <div className="step-number">1</div>
                    <span className="step-label">Personal Info</span>
                </div>
                <div className="step-line"></div>
                <div className={`step-indicator ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}`} data-step-indicator="2">
                    <div className="step-number">2</div>
                    <span className="step-label">Workshop Details</span>
                </div>
                <div className="step-line"></div>
                <div className={`step-indicator ${step === 3 ? 'active' : ''}`} data-step-indicator="3">
                    <div className="step-number">3</div>
                    <span className="step-label">Confirmation</span>
                </div>
            </div>

            {/* Form Steps */}
            {step < 3 ? (
                <form id="registrationForm" onSubmit={handleSubmit} noValidate>
                    {/* Step 1 Panel */}
                    {step === 1 && (
                        <div className="form-step-panel active" data-step-panel="1">
                            <div className={`form-group ${errors.name ? 'invalid' : ''}`}>
                                <label htmlFor="name">Full Name <span className="required-asterisk">*</span></label>
                                <div className="input-wrapper">
                                    <input 
                                        type="text" 
                                        id="name" 
                                        name="name" 
                                        value={formData.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        onBlur={() => handleInputBlur('name')}
                                        placeholder="John Doe" 
                                        autoComplete="name" 
                                    />
                                </div>
                                <span className="error-msg">{errors.name}</span>
                            </div>

                            <div className="form-grid">
                                <div className={`form-group ${errors.email ? 'invalid' : ''}`}>
                                    <label htmlFor="email">Email Address <span className="required-asterisk">*</span></label>
                                    <div className="input-wrapper">
                                        <input 
                                            type="email" 
                                            id="email" 
                                            name="email" 
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                            onBlur={() => handleInputBlur('email')}
                                            placeholder="john.doe@example.com" 
                                            autoComplete="email" 
                                        />
                                    </div>
                                    <span className="error-msg">{errors.email}</span>
                                </div>

                                <div className={`form-group ${errors.phone ? 'invalid' : ''}`}>
                                    <label htmlFor="phone">Phone Number <span className="required-asterisk">*</span></label>
                                    <div className="input-wrapper">
                                        <input 
                                            type="tel" 
                                            id="phone" 
                                            name="phone" 
                                            value={formData.phone}
                                            onChange={(e) => handleInputChange('phone', e.target.value)}
                                            onBlur={() => handleInputBlur('phone')}
                                            placeholder="+1 (555) 123-4567" 
                                            autoComplete="tel" 
                                        />
                                    </div>
                                    <span className="error-msg">{errors.phone}</span>
                                </div>
                            </div>

                            <div className={`form-group ${errors.institution ? 'invalid' : ''}`}>
                                <label htmlFor="institution">Institution or College Name <span className="required-asterisk">*</span></label>
                                <div className="input-wrapper">
                                    <input 
                                        type="text" 
                                        id="institution" 
                                        name="institution" 
                                        value={formData.institution}
                                        onChange={(e) => handleInputChange('institution', e.target.value)}
                                        onBlur={() => handleInputBlur('institution')}
                                        placeholder="Stanford University" 
                                        autoComplete="organization" 
                                    />
                                </div>
                                <span className="error-msg">{errors.institution}</span>
                            </div>

                            <div className="form-actions wizard-actions">
                                <div></div>
                                <button type="button" className="btn btn-primary btn-next-step" onClick={handleNextStep}>
                                    <span>Next Step</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2 Panel */}
                    {step === 2 && (
                        <div className="form-step-panel active" data-step-panel="2">
                            <div className="form-grid">
                                <div className={`form-group ${errors.workshop ? 'invalid' : ''}`}>
                                    <label htmlFor="workshop">Workshop Name <span className="required-asterisk">*</span></label>
                                    <div className="input-wrapper">
                                        <select 
                                            id="workshop" 
                                            name="workshop"
                                            value={formData.workshop}
                                            onChange={(e) => handleInputChange('workshop', e.target.value)}
                                            onBlur={() => handleInputBlur('workshop')}
                                        >
                                            <option value="" disabled>Select a workshop</option>
                                            <option value="Advanced Web Architectures with React">Advanced Web Architectures with React</option>
                                            <option value="UI/UX Visual Design & Layout Systems">UI/UX Visual Design & Layout Systems</option>
                                            <option value="AI-Powered Agentic Workflows with Python">AI-Powered Agentic Workflows with Python</option>
                                            <option value="Modern Cloud Infrastructure & Security">Modern Cloud Infrastructure & Security</option>
                                            <option value="Enterprise Agile Project Delivery">Enterprise Agile Project Delivery</option>
                                        </select>
                                    </div>
                                    <span className="error-msg">{errors.workshop}</span>
                                </div>

                                <div className={`form-group ${errors.date ? 'invalid' : ''}`}>
                                    <label htmlFor="date">Workshop Date <span className="required-asterisk">*</span></label>
                                    <div className="input-wrapper">
                                        <input 
                                            type="date" 
                                            id="date" 
                                            name="date" 
                                            value={formData.date}
                                            onChange={(e) => handleInputChange('date', e.target.value)}
                                            onBlur={() => handleInputBlur('date')}
                                        />
                                    </div>
                                    <span className="error-msg">{errors.date}</span>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="notes">Additional Notes (Optional)</label>
                                <div className="input-wrapper">
                                    <textarea 
                                        id="notes" 
                                        name="notes" 
                                        value={formData.notes}
                                        onChange={(e) => handleInputChange('notes', e.target.value)}
                                        placeholder="Write any specific requirements or expectations..." 
                                        rows="4"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="form-actions wizard-actions">
                                <button type="button" className="btn btn-secondary btn-prev-step" onClick={handlePrevStep}>
                                    <span>Previous</span>
                                </button>
                                <div className="btn-group-right">
                                    <button type="button" className="btn btn-secondary" onClick={handleReset}>
                                        <span>Reset Form</span>
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        <span>Register</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </form>
            ) : (
                /* Step 3: Confirmation Message card */
                <div id="confirmationMessage" className="confirmation-section">
                    <div className="confirmation-card reveal active">
                        <div className="confirmation-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <div className="confirmation-body">
                            <h3>Registration Confirmed!</h3>
                            <p>Thank you, <strong>{registeredUser?.name}</strong>. Your registration is successful.</p>
                            <div className="confirmation-details">
                                <div className="confirmation-details-item">
                                    <span className="label">Reference ID</span>
                                    <span className="value" style={{ color: 'var(--primary)', fontWeight: 700 }}>{registeredUser?.referenceId}</span>
                                </div>
                                <div className="confirmation-details-item">
                                    <span className="label">Participant</span>
                                    <span className="value">{registeredUser?.name}</span>
                                </div>
                                <div className="confirmation-details-item">
                                    <span className="label">Workshop</span>
                                    <span className="value">{registeredUser?.workshop}</span>
                                </div>
                                <div className="confirmation-details-item">
                                    <span className="label">Date</span>
                                    <span className="value">{formatDate(registeredUser?.date)}</span>
                                </div>
                            </div>
                            
                            <div className="form-actions" style={{ marginTop: '1.5rem', border: 'none', padding: '0' }}>
                                <button type="button" className="btn btn-secondary" onClick={() => downloadPDF(registeredUser)}>Download Confirmation</button>
                                <button type="button" className="btn btn-primary" onClick={handleRegisterAnother}>Register Another</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
