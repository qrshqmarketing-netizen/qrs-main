// Twilio's delivery reports for the texts we send (lib/sms.js sets this address as each message's StatusCallback). Updates the message's
// status (sent, delivered, undelivered, failed); error 21610 means the number texted STOP to us, so it goes on the opt-out list.
import { dbRequest } from '@/lib/supabase';
import { suppress, toE164, validTwilioRequest } from '@/lib/sms';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const params = Object.fromEntries(await request.formData());
  if (!validTwilioRequest(request, params)) return new Response('Forbidden', { status: 403 });
  const sid = String(params.MessageSid || params.SmsSid || '');
  const status = String(params.MessageStatus || params.SmsStatus || '').toLowerCase();
  if (!/^SM|^MM/.test(sid) || !/^[a-z_]+$/.test(status)) return new Response(null, { status: 204 });
  try {
    const code = params.ErrorCode ? String(params.ErrorCode) : '';
    await dbRequest(`sms_messages?twilio_sid=eq.${encodeURIComponent(sid)}`, { method: 'PATCH', body: { status, ...(code && { error: `Twilio error ${code}` }) } });
    if (code === '21610') {
      const to = toE164(params.To);
      if (to) await suppress(to, 'twilio-21610');
    }
  } catch (err) {
    console.error('[sms status]', err.message);
  }
  return new Response(null, { status: 204 });
}
