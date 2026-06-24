import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { RegistryContext } from '../context/RegistryContext';
import { formatDate } from '../utils/date';
import { downloadPDF } from '../utils/pdf';

export default function Dashboard() {
    const { participants, clearParticipants } = useContext(RegistryContext);
    const [searchQuery, setSearchQuery] = useState('');
    const [workshopFilter, setWorkshopFilter] = useState('all');
    const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);

    // 1. Calculate Stats
    const total = participants.length;

    const today = new Date();
    const todayRegistrations = participants.filter(p => {
        if (!p.createdAt) return false;
        const created = new Date(p.createdAt);
        return created.getDate() === today.getDate() &&
               created.getMonth() === today.getMonth() &&
               created.getFullYear() === today.getFullYear();
    }).length;

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const uniqueUpcomingDates = new Set(
        participants
            .filter(p => {
                const wsDate = new Date(p.date);
                return wsDate >= todayStart;
            })
            .map(p => p.date)
    ).size;

    // 2. Export CSV
    const handleExportCSV = () => {
        if (participants.length === 0) {
            alert("No participant records available to export.");
            return;
        }

        const headers = ["Reference ID", "Full Name", "Email", "Phone", "Institution", "Workshop", "Date", "Notes", "Registration Date"];
        const rows = participants.map(p => [
            p.referenceId,
            p.name,
            p.email,
            p.phone,
            p.institution,
            p.workshop,
            p.date,
            p.notes || '',
            p.createdAt || ''
        ]);

        const csvRows = [headers.join(","), ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(","))];
        const csvString = csvRows.join("\r\n");
        
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `EduRegistry-Attendees-${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    // 3. Clear All Ledger
    const handleClearAll = () => {
        if (participants.length === 0) {
            alert("The registration ledger is already empty.");
            return;
        }
        setIsClearConfirmOpen(true);
    };

    const confirmClear = () => {
        clearParticipants();
        setIsClearConfirmOpen(false);
    };

    const cancelClear = () => {
        setIsClearConfirmOpen(false);
    };

    // 4. Filtering participants
    let filtered = [...participants];

    if (workshopFilter !== 'all') {
        filtered = filtered.filter(p => p.workshop === workshopFilter);
    }

    const query = searchQuery.trim().toLowerCase();
    if (query) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.email.toLowerCase().includes(query) ||
            p.institution.toLowerCase().includes(query) ||
            p.referenceId.toLowerCase().includes(query)
        );
    }

    return (
        <div>
            {/* Header / Navbar */}
            <Navbar onOpenRegisterModal={() => {}} />

            {/* Floating Background Shapes */}
            <div className="floating-shape shape-1" style={{ opacity: 0.05 }}></div>
            <div className="floating-shape shape-2" style={{ opacity: 0.05 }}></div>

            <div className="app-container" style={{ paddingTop: '7rem', minHeight: '85vh' }}>
                
                {/* Dashboard Section */}
                <section id="dashboard" className="card list-card reveal active" style={{ marginBottom: '4rem' }}>
                    <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.6rem', color: 'var(--text-primary)' }}>Registrations Ledger</h2>
                            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Live metrics and attendee records of the portal registrations.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button 
                                type="button" 
                                className="btn btn-secondary" 
                                onClick={handleExportCSV}
                                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                                Export CSV
                            </button>
                            <button 
                                type="button" 
                                className="btn btn-secondary" 
                                onClick={handleClearAll}
                                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', color: '#EF4444', borderColor: 'rgba(239, 68, 68, 0.2)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                                Clear All
                            </button>
                        </div>
                    </div>

                    {/* Stats Dashboard row */}
                    <div className="dashboard-stats-grid">
                        <div className="dashboard-stat-card">
                            <span className="stat-card-label">Total Participants</span>
                            <span className="stat-card-value">{total}</span>
                        </div>
                        <div className="dashboard-stat-card">
                            <span className="stat-card-label">Today's Registrations</span>
                            <span className="stat-card-value">{todayRegistrations}</span>
                        </div>
                        <div className="dashboard-stat-card">
                            <span className="stat-card-label">Active Workshop Dates</span>
                            <span className="stat-card-value">{uniqueUpcomingDates}</span>
                        </div>
                    </div>

                    {/* Dashboard Controls */}
                    <div className="dashboard-controls">
                        <div className="search-box-wrapper">
                            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            <input 
                                type="text" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by name, email or college..."
                            />
                        </div>
                        
                        <div className="filter-box-wrapper">
                            <select 
                                value={workshopFilter}
                                onChange={(e) => setWorkshopFilter(e.target.value)}
                            >
                                <option value="all">All Workshops</option>
                                <option value="Advanced Web Architectures with React">Advanced Web Architectures with React</option>
                                <option value="UI/UX Visual Design & Layout Systems">UI/UX Visual Design & Layout Systems</option>
                                <option value="AI-Powered Agentic Workflows with Python">AI-Powered Agentic Workflows with Python</option>
                                <option value="Modern Cloud Infrastructure & Security">Modern Cloud Infrastructure & Security</option>
                                <option value="Enterprise Agile Project Delivery">Enterprise Agile Project Delivery</option>
                            </select>
                        </div>
                    </div>

                    {/* Participant Table */}
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Attendee Name</th>
                                    <th>Contact Info</th>
                                    <th>Institution / College</th>
                                    <th>Workshop Details</th>
                                    <th>Schedule Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0 ? (
                                    <tr className="empty-state-row">
                                        <td colSpan="6">
                                            <div className="empty-state" style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                                <div className="empty-state-icon" style={{ marginBottom: '1rem', opacity: 0.6, display: 'flex', justifyContent: 'center' }}>
                                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                                        <circle cx="9" cy="7" r="4"></circle>
                                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                                    </svg>
                                                </div>
                                                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                                                    {participants.length === 0 ? 'No registrations recorded' : 'No matching attendees found'}
                                                </h3>
                                                <p style={{ fontSize: '0.85rem', maxWidth: '320px', margin: '0 auto 1.5rem auto' }}>
                                                    {participants.length === 0 
                                                        ? 'All participant registrations created in the portal will appear here in real-time.' 
                                                        : 'Try adjusting search terms or resetting the workshop filter option.'}
                                                </p>
                                                {participants.length === 0 && (
                                                    <Link to="/#register" className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '0.5rem 1.2rem', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
                                                        Register Attendee
                                                    </Link>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map((p, idx) => (
                                        <tr key={p.referenceId || idx}>
                                            <td>
                                                <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{p.name}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace', marginTop: '0.2rem' }}>{p.referenceId}</div>
                                            </td>
                                            <td>
                                                <div className="user-contact-details">
                                                    <strong style={{ color: 'var(--text-primary)' }}>{p.email}</strong>
                                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{p.phone}</span>
                                                </div>
                                            </td>
                                            <td>{p.institution}</td>
                                            <td>
                                                <span className="hero-badge" style={{ fontSize: '0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', fontWeight: 600, borderRadius: '4px', padding: '0.25rem 0.6rem' }}>
                                                    {p.workshop}
                                                </span>
                                                {p.notes && (
                                                    <div 
                                                        style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.35rem', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} 
                                                        title={p.notes}
                                                    >
                                                        Note: {p.notes}
                                                    </div>
                                                )}
                                            </td>
                                            <td>
                                                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{formatDate(p.date)}</div>
                                            </td>
                                            <td>
                                                <button 
                                                    type="button" 
                                                    className="btn btn-secondary btn-download-row" 
                                                    onClick={() => downloadPDF(p)}
                                                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.35rem', height: 'auto', cursor: 'pointer' }}
                                                >
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                                        <polyline points="7 10 12 15 17 10"></polyline>
                                                        <line x1="12" y1="15" x2="12" y2="3"></line>
                                                    </svg>
                                                    Pass
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Footer */}
                <Footer onOpenRegisterModal={() => {}} />

            </div>

            {/* Confirm Clear Modal */}
            {isClearConfirmOpen && (
                <div className="modal-overlay open" style={{ display: 'flex' }} onClick={(e) => { if (e.target.classList.contains('modal-overlay')) cancelClear(); }}>
                    <div className="modal-container" style={{ maxWidth: '420px', padding: '2rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Wipe Ledger Records?</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.75rem' }}>
                            Are you sure you want to clear all registered participants? This action is permanent and cannot be undone.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                            <button type="button" className="btn btn-secondary" onClick={cancelClear} style={{ padding: '0.5rem 1rem' }}>Cancel</button>
                            <button type="button" className="btn btn-primary" onClick={confirmClear} style={{ padding: '0.5rem 1rem', backgroundColor: '#EF4444', borderColor: '#EF4444' }}>Wipe Data</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
