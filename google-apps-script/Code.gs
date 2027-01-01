// Google Apps Script for the Raheel Jamal portfolio contact form.
// Deploy as a Web App: Execute as Me; Who has access: Anyone.

const EMAIL_TO = 'syedraheelshah0318@gmail.com';

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return jsonResponse({ success: true });

    const name = String(data.name || '').trim().slice(0, 120);
    const email = String(data.email || '').trim().slice(0, 254);
    const subject = String(data.subject || 'General Portfolio Inquiry').trim().slice(0, 180);
    const message = String(data.message || '').trim().slice(0, 10000);
    const page = String(data.page || 'https://raheeljamal.vercel.app/').trim().slice(0, 500);

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return jsonResponse({ success: false, error: 'Invalid submission.' });
    }

    const body = [
      'New message from your portfolio contact form',
      '',
      'Name: ' + name,
      'Email: ' + email,
      'Subject: ' + subject,
      '',
      'Message:',
      message,
      '',
      'Page: ' + page
    ].join('\n');

    MailApp.sendEmail({
      to: EMAIL_TO,
      replyTo: email,
      subject: '[Portfolio Inquiry] ' + subject,
      body: body,
      name: 'Raheel Jamal Portfolio'
    });

    return jsonResponse({ success: true });
  } catch (error) {
    console.error(error);
    return jsonResponse({ success: false, error: 'Unable to send your message right now.' });
  }
}