import { formatDate } from './date.js';

function sanitize(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getModernTicketHTML(participant) {
    const safeName = sanitize(participant.name);
    const safeRef = sanitize(participant.referenceId);
    const safeEmail = sanitize(participant.email);
    const safePhone = sanitize(participant.phone);
    const safeInst = sanitize(participant.institution);
    const safeWorkshop = sanitize(participant.workshop);
    const safeDate = formatDate(participant.date);
    const safeNotes = participant.notes ? sanitize(participant.notes) : '';
    const logoUrl = window.location.origin + '/assets/images/favicon.png';

    return `
        <div style="font-family: 'Plus Jakarta Sans', 'Outfit', Arial, sans-serif; padding: 35px; border-radius: 16px; border: 1px solid #E2E8F0; width: 620px; color: #0F172A; background: #ffffff; box-sizing: border-box; position: relative;">
            <!-- Top banner gradient -->
            <div style="height: 6px; background: linear-gradient(90deg, #4F46E5, #7C3AED); position: absolute; top: 0; left: 0; right: 0; border-top-left-radius: 16px; border-top-right-radius: 16px;"></div>
            
            <!-- Header Table -->
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px; margin-top: 10px;">
                <tr>
                    <td style="vertical-align: middle; text-align: left;">
                        <div style="font-size: 24px; font-weight: 800; color: #0F172A; letter-spacing: -0.02em; line-height: 1.2;">
                            <img src="${logoUrl}" style="display: inline-block; width: 24px; height: 24px; vertical-align: middle; margin-right: 6px; object-fit: contain;">
                            EduRegistry
                        </div>
                        <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Institute for Advanced Learning</div>
                    </td>
                    <td style="text-align: right; vertical-align: middle;">
                        <span style="background-color: #DEF7EC; color: #03543F; font-size: 11px; font-weight: 700; padding: 6px 12px; border-radius: 100px; text-transform: uppercase; letter-spacing: 0.05em; display: inline-block;">Confirmed</span>
                    </td>
                </tr>
            </table>
            
            <!-- Border separator -->
            <div style="border-bottom: 1px dashed #E2E8F0; margin-bottom: 25px; padding-bottom: 15px;">
                <div style="font-size: 11px; font-weight: 600; text-transform: uppercase; color: #4F46E5; letter-spacing: 0.05em;">Admission Pass</div>
                <div style="font-size: 20px; font-weight: 700; margin-top: 5px; color: #0F172A; line-height: 1.3;">${safeWorkshop}</div>
            </div>
            
            <!-- Details Grid Table -->
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
                <tr>
                    <td style="width: 50%; padding-bottom: 20px; vertical-align: top; text-align: left;">
                        <div style="font-size: 11px; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; margin-bottom: 4px;">Attendee Name</div>
                        <div style="font-size: 14px; font-weight: 600; color: #0F172A;">${safeName}</div>
                    </td>
                    <td style="width: 50%; padding-bottom: 20px; vertical-align: top; text-align: left;">
                        <div style="font-size: 11px; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; margin-bottom: 4px;">Reference ID</div>
                        <div style="font-size: 14px; font-weight: 700; color: #4F46E5;">${safeRef}</div>
                    </td>
                </tr>
                <tr>
                    <td style="width: 50%; padding-bottom: 20px; vertical-align: top; text-align: left;">
                        <div style="font-size: 11px; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; margin-bottom: 4px;">Email Address</div>
                        <div style="font-size: 14px; font-weight: 500; color: #0F172A; word-break: break-all;">${safeEmail}</div>
                    </td>
                    <td style="width: 50%; padding-bottom: 20px; vertical-align: top; text-align: left;">
                        <div style="font-size: 11px; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; margin-bottom: 4px;">Phone Number</div>
                        <div style="font-size: 14px; font-weight: 500; color: #0F172A;">${safePhone}</div>
                    </td>
                </tr>
                <tr>
                    <td colspan="2" style="padding-bottom: 20px; vertical-align: top; text-align: left;">
                        <div style="font-size: 11px; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; margin-bottom: 4px;">Institution / College</div>
                        <div style="font-size: 14px; font-weight: 500; color: #0F172A;">${safeInst}</div>
                    </td>
                </tr>
                <tr>
                    <td colspan="2" style="padding-bottom: 10px; vertical-align: top; text-align: left;">
                        <div style="font-size: 11px; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; margin-bottom: 4px;">Workshop Date</div>
                        <div style="font-size: 14px; font-weight: 600; color: #0F172A;">${safeDate}</div>
                    </td>
                </tr>
            </table>
            
            <!-- Notes -->
            ${safeNotes ? `
            <div style="background-color: #F8FAFC; padding: 15px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #4F46E5; box-sizing: border-box; text-align: left;">
                <div style="font-size: 10px; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; margin-bottom: 4px; font-weight: 600;">Additional Notes</div>
                <div style="font-size: 12px; color: #334155; line-height: 1.5; font-style: italic;">"${safeNotes}"</div>
            </div>
            ` : ''}
            
            <!-- Barcode separator -->
            <div style="border-top: 1px dashed #E2E8F0; padding-top: 25px; text-align: center;">
                <div style="height: 35px; margin: 0 auto 8px auto; text-align: center; font-size: 0;">
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 4px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 4px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 4px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 4px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 4px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 4px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 4px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 1px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 3px; height: 35px; background: #000; margin-right: 1px;"></span>
                    <span style="display: inline-block; width: 2px; height: 35px; background: #000; margin-right: 1px;"></span>
                </div>
                <div style="font-size: 10px; font-family: monospace; letter-spacing: 0.1em; color: #64748B;">*${safeRef}*</div>
            </div>
        </div>
    `;
}

export function downloadPDF(participant) {
    if (!window.html2pdf) {
        alert("PDF generator library is not loaded. Please check your internet connection.");
        return;
    }

    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = '0';
    container.style.top = '0';
    container.style.zIndex = '-9999';
    container.style.pointerEvents = 'none';
    container.style.opacity = '1';

    const element = document.createElement('div');
    element.style.width = '620px';
    element.style.background = '#ffffff';
    element.style.padding = '0';
    element.innerHTML = getModernTicketHTML(participant);

    container.appendChild(element);
    document.body.appendChild(container);

    const images = element.querySelectorAll('img');
    const imagePromises = Array.from(images).map(img => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise(resolve => {
            img.onload = resolve;
            img.onerror = resolve;
        });
    });

    Promise.all(imagePromises).then(() => {
        return new Promise(resolve => setTimeout(resolve, 150));
    }).then(() => {
        const opt = {
            margin:       15,
            filename:     `Confirmation-${participant.referenceId}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, logging: false },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        return window.html2pdf().from(element).set(opt).save();
    }).then(() => {
        document.body.removeChild(container);
    }).catch(err => {
        console.error("PDF generation failed:", err);
        if (container.parentNode) {
            document.body.removeChild(container);
        }
    });
}
