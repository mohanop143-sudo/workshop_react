import React, { createContext, useState, useEffect } from 'react';

export const RegistryContext = createContext();

export function RegistryProvider({ children }) {
    const [participants, setParticipants] = useState(() => {
        const stored = localStorage.getItem('workshop_participants');
        return stored ? JSON.parse(stored) : [];
    });

    const addParticipant = (newParticipant) => {
        const participantWithTime = {
            ...newParticipant,
            createdAt: new Date().toISOString()
        };
        const updated = [...participants, participantWithTime];
        setParticipants(updated);
        localStorage.setItem('workshop_participants', JSON.stringify(updated));
        return participantWithTime;
    };

    const clearParticipants = () => {
        setParticipants([]);
        localStorage.removeItem('workshop_participants');
    };

    return (
        <RegistryContext.Provider value={{ participants, addParticipant, clearParticipants }}>
            {children}
        </RegistryContext.Provider>
    );
}
