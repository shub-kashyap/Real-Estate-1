import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file from the current directory, loading all variables
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      {
        name: 'api-send-middleware',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url === '/api/send' && req.method === 'POST') {
              let body = '';
              req.on('data', chunk => {
                body += chunk;
              });
              req.on('end', async () => {
                try {
                  const parsed = JSON.parse(body);
                  const apiKey = env.RESEND_API_KEY;
                  const recipient = env.RECIPIENT_EMAIL;

                  if (!apiKey || !recipient) {
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ 
                      success: false, 
                      message: 'RESEND_API_KEY or RECIPIENT_EMAIL is missing in local .env file.' 
                    }));
                    return;
                  }

                  const resendRes = await fetch("https://api.resend.com/emails", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      "Authorization": `Bearer ${apiKey}`
                    },
                    body: JSON.stringify({
                      from: "RelxTower Inquiry <onboarding@resend.dev>",
                      to: recipient,
                      subject: parsed.subject || "New RelxTower Website Inquiry",
                      html: `
                        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                          <h2 style="color: #d29751; border-bottom: 2px solid #d29751; padding-bottom: 10px;">New Website Inquiry (Local Dev)</h2>
                          <p><strong>Name:</strong> ${parsed.name}</p>
                          <p><strong>Email:</strong> ${parsed.email}</p>
                          <p><strong>Subject:</strong> ${parsed.subject || 'No Subject'}</p>
                          <p><strong>Message:</strong></p>
                          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; font-style: italic;">
                            ${(parsed.message || '').replace(/\n/g, '<br/>')}
                          </div>
                        </div>
                      `
                    })
                  });

                  const status = resendRes.status;
                  const data = await resendRes.json();
                  res.writeHead(status, { 'Content-Type': 'application/json' });
                  res.end(JSON.stringify({ success: resendRes.ok, data }));
                } catch (e) {
                  res.writeHead(500, { 'Content-Type': 'application/json' });
                  res.end(JSON.stringify({ success: false, message: e.message }));
                }
              });
            } else {
              next();
            }
          });
        }
      }
    ]
  };
})
