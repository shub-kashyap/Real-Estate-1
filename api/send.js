export default async function handler(request, response) {
  // Only allow POST requests
  if (request.method !== 'POST') {
    return response.status(405).json({ message: 'Method Not Allowed' });
  }

  const { name, email, subject, message } = request.body;

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.RECIPIENT_EMAIL;

  if (!resendApiKey) {
    return response.status(500).json({ 
      success: false, 
      message: 'RESEND_API_KEY is not defined in the Vercel environment variables.' 
    });
  }

  if (!recipientEmail) {
    return response.status(500).json({ 
      success: false, 
      message: 'RECIPIENT_EMAIL is not defined in the Vercel environment variables.' 
    });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`
      },
      body: JSON.stringify({
        from: "RelxTower Inquiry <onboarding@resend.dev>",
        to: recipientEmail,
        subject: subject || "New RelxTower Website Inquiry",
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #d29751; border-bottom: 2px solid #d29751; padding-bottom: 10px;">New Website Inquiry</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject || 'No Subject'}</p>
            <p><strong>Message:</strong></p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; font-style: italic;">
              ${message.replace(/\n/g, '<br/>')}
            </div>
          </div>
        `
      })
    });

    const data = await res.json();
    if (res.ok) {
      return response.status(200).json({ success: true, data });
    } else {
      return response.status(res.status).json({ success: false, message: data.message || 'Resend API returned an error.' });
    }
  } catch (error) {
    return response.status(500).json({ success: false, message: error.message });
  }
}
