const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
})[character]);

function createContactEmail({ name, email, message }) {
    return {
        subject: 'New portfolio contact form message',
        text: `New message from your portfolio contact form

Name: ${name}
Email: ${email}

Message:
${message}`,
        html: `
            <div style="margin:0;padding:24px;background-color:#f3f4f6;font-family:Arial,sans-serif;color:#1f2937">
                <div style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
                    <div style="padding:20px 24px;background-color:#2563eb;color:#ffffff">
                        <h1 style="margin:0;font-size:20px">New portfolio message</h1>
                    </div>
                    <div style="padding:24px">
                        <p style="margin:0 0 20px;color:#4b5563">You received a new message through your web portfolio.</p>
                        <table style="width:100%;border-collapse:collapse">
                            <tr>
                                <td style="padding:8px 0;color:#6b7280;font-weight:bold;vertical-align:top">Name</td>
                                <td style="padding:8px 0">${escapeHtml(name)}</td>
                            </tr>
                            <tr>
                                <td style="padding:8px 0;color:#6b7280;font-weight:bold;vertical-align:top">Email</td>
                                <td style="padding:8px 0">${escapeHtml(email)}</td>
                            </tr>
                        </table>
                        <h2 style="margin:20px 0 8px;font-size:16px">Message</h2>
                        <div style="padding:16px;background-color:#f9fafb;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(message)}</div>
                    </div>
                </div>
            </div>
        `
    };
}

module.exports = createContactEmail;
