/**
 * Netlify Function: /netlify/functions/appointment.js
 * 
 * Handles appointment submissions originating from:
 * 1. The Contact page form (source: 'contact_form')
 * 2. The AI Chatbot booking flow (source: 'chatbot')
 * 
 * In this production-ready template:
 * - It validates and sanitizes incoming fields
 * - Logs appointment data securely to server logs
 * - Returns a structured JSON response to the front-end
 * 
 * HOW TO CONNECT AUTOMATIC NOTIFICATIONS:
 * See the commented sections below to easily plug in:
 * - Option A: Resend / Nodemailer (Instant email to clinic receptionist & patient confirmation)
 * - Option B: Google Sheets Webhook (Automatically add a row to Google Sheets via Apps Script or Zapier)
 * - Option C: Formspree or WhatsApp Business API
 */

exports.handler = async function (event, context) {
  // Only accept POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json', 'Allow': 'POST' },
      body: JSON.stringify({ error: 'Method Not Allowed. Please send a POST request.' })
    };
  }

  try {
    const payload = JSON.parse(event.body || '{}');

    // Extract fields
    const {
      fullName,
      phone,
      email,
      service,
      dateTime,
      message,
      source
    } = payload;

    // Validate required fields
    if (!fullName || !phone) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: false,
          error: 'Le nom et le numéro de téléphone sont obligatoires.'
        })
      };
    }

    // Sanitize data
    const booking = {
      fullName: String(fullName).trim().slice(0, 100),
      phone: String(phone).trim().slice(0, 40),
      email: email ? String(email).trim().slice(0, 120) : 'Non renseigné',
      service: service ? String(service).trim().slice(0, 100) : 'Général',
      dateTime: dateTime ? String(dateTime).trim().slice(0, 50) : 'À convenir',
      message: message ? String(message).trim().slice(0, 500) : '',
      source: source || 'website',
      receivedAt: new Date().toISOString()
    };

    // Log the appointment details to serverless console
    console.log('==============================================');
    console.log('📌 NOUVELLE DEMANDE DE RENDEZ-VOUS REÇUE :');
    console.log(`- Patient     : ${booking.fullName}`);
    console.log(`- Téléphone   : ${booking.phone}`);
    console.log(`- Email       : ${booking.email}`);
    console.log(`- Soin        : ${booking.service}`);
    console.log(`- Date / Heure: ${booking.dateTime}`);
    console.log(`- Notes       : ${booking.message}`);
    console.log(`- Source      : ${booking.source}`);
    console.log(`- Date/Heure  : ${booking.receivedAt}`);
    console.log('==============================================');

    /* --------------------------------------------------------------------------
     * 💡 OPTION A: SEND EMAIL VIA RESEND (Recommended)
     * 
     * 1. Run in terminal: npm install resend
     * 2. In Netlify dashboard, add environment variable: RESEND_API_KEY
     * 3. Uncomment the block below:
     * 
     * const { Resend } = require('resend');
     * const resend = new Resend(process.env.RESEND_API_KEY);
     * 
     * await resend.emails.send({
     *   from: 'Clinique Sourire <rdv@votre-domaine.com>',
     *   to: ['secretariat@votre-domaine.com'],
     *   subject: `🦷 Nouveau RDV : ${booking.fullName} - ${booking.service}`,
     *   html: `
     *     <h2>Nouvelle demande de rendez-vous</h2>
     *     <p><strong>Patient :</strong> ${booking.fullName}</p>
     *     <p><strong>Téléphone :</strong> ${booking.phone}</p>
     *     <p><strong>Email :</strong> ${booking.email}</p>
     *     <p><strong>Soin demandé :</strong> ${booking.service}</p>
     *     <p><strong>Date souhaitée :</strong> ${booking.dateTime}</p>
     *     <p><strong>Message :</strong> ${booking.message}</p>
     *     <p><strong>Source :</strong> ${booking.source}</p>
     *   `
     * });
     * -------------------------------------------------------------------------- */

    /* --------------------------------------------------------------------------
     * 💡 OPTION B: SEND TO GOOGLE SHEETS / ZAPIER WEBHOOK
     * 
     * 1. Create a Google Form / Apps Script or Zapier "Catch Webhook" URL
     * 2. Add environment variable in Netlify: GOOGLE_SHEETS_WEBHOOK_URL
     * 3. Uncomment the block below:
     * 
     * if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
     *   await fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL, {
     *     method: 'POST',
     *     headers: { 'Content-Type': 'application/json' },
     *     body: JSON.stringify(booking)
     *   });
     * }
     * -------------------------------------------------------------------------- */

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
      },
      body: JSON.stringify({
        success: true,
        message: 'Demande de rendez-vous enregistrée avec succès.',
        bookingId: 'RDV-' + Date.now().toString(36).toUpperCase()
      })
    };

  } catch (error) {
    console.error('Error processing appointment:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: 'Erreur interne lors de l’enregistrement de votre rendez-vous.'
      })
    };
  }
};

