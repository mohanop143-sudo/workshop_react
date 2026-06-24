/**
 * Formats a date string from YYYY-MM-DD to a more readable local format (e.g. Oct 25, 2026).
 * @param {string} dateString 
 * @returns {string}
 */
export function formatDate(dateString) {
    if (!dateString) return '';
    
    // Parse using UTC components to prevent timezone shifts across locations
    const parts = dateString.split('-');
    if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1; // 0-indexed
        const day = parseInt(parts[2], 10);
        
        const date = new Date(Date.UTC(year, month, day));
        if (!isNaN(date.getTime())) {
            const options = { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' };
            return date.toLocaleDateString(undefined, options);
        }
    }
    
    const fallbackDate = new Date(dateString);
    if (!isNaN(fallbackDate.getTime())) {
        return fallbackDate.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    }
    
    return dateString;
}
