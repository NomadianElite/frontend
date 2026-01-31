// Supabase Edge Function for sending welcome emails via Resend
// Deploy with: supabase functions deploy send-welcome-email

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const { email } = await req.json()

        if (!email) {
            return new Response(
                JSON.stringify({ error: 'Email is required' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            )
        }

        const resendApiKey = Deno.env.get('RESEND_API_KEY')
        if (!resendApiKey) {
            throw new Error('RESEND_API_KEY not configured')
        }

        // Send welcome email via Resend API
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${resendApiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: 'Nomadian <hello@no-reply.nomadianelite.com>',
                to: email,
                subject: 'Welcome to Nomadian - Early Access Confirmed',
                html: `
          <div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h1 style="font-size: 28px; font-weight: 600; color: #1a1a1a; margin: 0;">Nomadian</h1>
            </div>
            
            <h2 style="font-size: 24px; font-weight: 500; color: #1a1a1a; margin-bottom: 20px;">
              You're In! 🎉
            </h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #4a4a4a; margin-bottom: 20px;">
              Thank you for joining Nomadian's early access list. You're now among the first to know when we launch our Shariah-compliant hotel investment platform.
            </p>
            
            <p style="font-size: 16px; line-height: 1.6; color: #4a4a4a; margin-bottom: 20px;">
              <strong>What to expect:</strong>
            </p>
            
            <ul style="font-size: 16px; line-height: 1.8; color: #4a4a4a; margin-bottom: 30px;">
              <li>Priority access to investment opportunities</li>
              <li>Exclusive updates on our Saudi Arabia hotel properties</li>
              <li>Early investor benefits when we launch</li>
            </ul>
            
            <p style="font-size: 16px; line-height: 1.6; color: #4a4a4a; margin-bottom: 30px;">
              We're building something special — premium hospitality investments that align with your values.
            </p>
            
            <p style="font-size: 14px; color: #888; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee;">
              Questions? Reply to this email — we'd love to hear from you.
            </p>
            
            <p style="font-size: 14px; color: #888;">
              — The Nomadian Team
            </p>
          </div>
        `,
            }),
        })

        if (!response.ok) {
            const errorData = await response.json()
            console.error('Resend API error:', errorData)
            throw new Error(`Resend API error: ${errorData.message || 'Unknown error'}`)
        }

        const data = await response.json()
        console.log('Email sent successfully:', data)

        return new Response(
            JSON.stringify({ success: true, messageId: data.id }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )

    } catch (error) {
        console.error('Send email error:', error)
        return new Response(
            JSON.stringify({ error: error.message }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    }
})
