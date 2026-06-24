/**
 * Validation utility module for the React multi-step form.
 */

export function validateName(name) {
    const trimmed = name.trim();
    if (!trimmed) {
        return { isValid: false, message: 'Full Name is required.' };
    }
    if (trimmed.length < 2) {
        return { isValid: false, message: 'Full Name must be at least 2 characters.' };
    }
    return { isValid: true, message: '' };
}

export function validateEmail(email) {
    const trimmed = email.trim();
    if (!trimmed) {
        return { isValid: false, message: 'Email Address is required.' };
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmed)) {
        return { isValid: false, message: 'Please enter a valid email address.' };
    }
    return { isValid: true, message: '' };
}

export function validatePhone(phone) {
    const trimmed = phone.trim();
    if (!trimmed) {
        return { isValid: false, message: 'Phone Number is required.' };
    }
    const phoneRegex = /^\+?[\d\s\-()]{7,20}$/;
    const digitsOnly = trimmed.replace(/\D/g, '');
    if (!phoneRegex.test(trimmed) || digitsOnly.length < 7) {
        return { isValid: false, message: 'Please enter a valid phone number (minimum 7 digits).' };
    }
    return { isValid: true, message: '' };
}

export function validateInstitution(institution) {
    const trimmed = institution.trim();
    if (!trimmed) {
        return { isValid: false, message: 'Institution or College Name is required.' };
    }
    if (trimmed.length < 2) {
        return { isValid: false, message: 'Institution name must be at least 2 characters.' };
    }
    return { isValid: true, message: '' };
}

export function validateWorkshop(workshop) {
    if (!workshop) {
        return { isValid: false, message: 'Please select a workshop.' };
    }
    return { isValid: true, message: '' };
}

export function validateDate(dateString) {
    if (!dateString) {
        return { isValid: false, message: 'Workshop Date is required.' };
    }
    
    const selectedDate = new Date(dateString);
    if (isNaN(selectedDate.getTime())) {
        return { isValid: false, message: 'Please enter a valid date.' };
    }
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const compareDate = new Date(selectedDate);
    compareDate.setHours(0, 0, 0, 0);
    
    if (compareDate < today) {
        return { isValid: false, message: 'Workshop date cannot be in the past.' };
    }

    return { isValid: true, message: '' };
}

export function checkDuplicate(email, workshop, participants) {
    const targetEmail = email.trim().toLowerCase();
    const targetWorkshop = workshop.trim().toLowerCase();

    const isDuplicate = participants.some(p => 
        p.email.toLowerCase() === targetEmail && 
        p.workshop.toLowerCase() === targetWorkshop
    );

    if (isDuplicate) {
        return { 
            isValid: false, 
            message: 'This participant is already registered for this specific workshop.' 
        };
    }

    return { isValid: true, message: '' };
}
