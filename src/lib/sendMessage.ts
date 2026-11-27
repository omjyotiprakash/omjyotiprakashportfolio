import { site } from '@/data/site'

/* Delivers form messages straight to the inbox through FormSubmit
   (https://formsubmit.co): no server of our own, no email app needed.
   The very first message triggers a one-time activation email to that inbox;
   once the link in it is clicked, every message arrives directly.
   After activating, the address below can be swapped for the random alias
   FormSubmit provides, so the address is not visible in the page source. */
const ENDPOINT = `https://formsubmit.co/ajax/${site.email}`

export type OutgoingMessage = {
  name: string
  email: string
  message: string
  subject: string
  /** Which form sent it, shown in the email so replies have context. */
  page: string
  phone?: string
}

export async function sendMessage({ name, email, message, subject, page, phone }: OutgoingMessage) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name,
      email,
      ...(phone ? { phone } : {}),
      message,
      page,
      _subject: subject,
      _replyto: email,
      _template: 'table',
      _captcha: 'false',
    }),
  })
  const data = (await res.json().catch(() => ({}))) as { success?: string | boolean }
  if (!res.ok || String(data.success) !== 'true') throw new Error('Message could not be sent')
}
