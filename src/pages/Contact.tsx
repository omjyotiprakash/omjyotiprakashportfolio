import { useState, type ReactNode } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Mail, MessageCircle, Phone, UserRound } from 'lucide-react'
import { Meta } from '@/components/Meta'
import { QuoteCard } from '@/components/QuoteCard'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

/* Contact page. Messages are delivered straight to the inbox through FormSubmit
   (https://formsubmit.co) — no server of our own and no email app needed.
   The very first submission triggers a one-time activation email to that inbox;
   click the link in it and every message after that arrives directly.
   After activating, you can swap the address below for the random alias
   FormSubmit gives you, so the address is not visible in the page source. */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`

const MAX = 1000

type Status = 'idle' | 'sending' | 'sent' | 'error'

type Fields = { name: string; phone: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = f.phone.replace(/[^\d]/g, '')
  if (digits.length < 7 || digits.length > 15 || !/^\+?[\d\s()-]+$/.test(f.phone.trim())) e.phone = 'Enter a valid phone number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address.'
  if (f.message.trim().length < 10) e.message = 'Tell me a little more (at least 10 characters).'
  return e
}

const fieldBox =
  'flex items-center gap-3 rounded-xl border bg-neutral-50 px-4 transition-colors focus-within:border-neutral-400 focus-within:ring-2 focus-within:ring-neutral-900/5 dark:bg-neutral-800/60 dark:focus-within:border-neutral-500 dark:focus-within:ring-white/5'

function Field({
  label,
  error,
  icon,
  right,
  children,
}: {
  label: string
  error?: string
  icon: ReactNode
  right?: ReactNode
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-sm font-semibold">
        <span>
          {label} <span className="text-red-500">*</span>
        </span>
        {right}
      </span>
      <span
        className={cn(
          fieldBox,
          error ? 'border-red-500/70' : 'border-neutral-200 dark:border-neutral-700/70',
        )}
      >
        <span className="shrink-0 self-start pt-[17px] text-neutral-400 [&>svg]:size-4">{icon}</span>
        {children}
      </span>
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  )
}

const inputCls =
  'h-14 w-full min-w-0 bg-transparent text-[15px] outline-none placeholder:text-neutral-400 dark:placeholder:text-neutral-500'

export default function Contact() {
  const [f, setF] = useState<Fields>({ name: '', phone: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honey, setHoney] = useState('')

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = k === 'message' ? e.target.value.slice(0, MAX) : e.target.value
    setF((prev) => ({ ...prev, [k]: value }))
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    const found = validate(f)
    setErrors(found)
    if (Object.keys(found).length) return

    // Bots fill the hidden field; pretend it worked and send nothing.
    if (honey) return setStatus('sent')

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(),
          phone: f.phone.trim(),
          email: f.email.trim(),
          message: f.message.trim(),
          _subject: `Portfolio enquiry from ${f.name.trim()}`,
          _replyto: f.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean }
      if (!res.ok || String(data.success) !== 'true') throw new Error('Send failed')
      setStatus('sent')
      setF({ name: '', phone: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const mailtoFallback = `mailto:${site.email}?subject=${encodeURIComponent(
    `Portfolio enquiry from ${f.name.trim() || 'your site'}`,
  )}&body=${encodeURIComponent(f.message.trim())}`

  return (
    <>
      <Meta
        title="Contact — Om Jyoti Prakash"
        description="Get in touch with Om Jyoti Prakash for full-stack roles, freelance projects or collaborations."
      />

      <main className="mx-auto w-full max-w-3xl px-4 pt-14 pb-28 md:px-6 md:pt-20 lg:px-0">
        <header className="border-b border-neutral-200 pb-10 dark:border-neutral-800">
          <h1 className="font-serif text-6xl leading-none italic sm:text-7xl">Say Hello</h1>
          <p className="mt-4 text-lg text-neutral-500">Roles, freelance builds or a quick question, my inbox is open.</p>
        </header>

        <section className="mt-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-10 dark:border-neutral-800 dark:bg-neutral-900">
          <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
            <span className="size-2 rounded-full bg-emerald-500" />
            Inbox open
          </p>
          <h2 className="mt-4 font-sans text-3xl font-bold tracking-tight not-italic sm:text-4xl">Let&apos;s build something useful</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-neutral-500 dark:text-neutral-400">
            Share a few details about what you&apos;re working on. I usually reply within a day.
          </p>

          {status === 'sent' ? (
            <div role="status" className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6">
              <p className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="size-5 text-emerald-500" /> Message sent
              </p>
              <p className="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                Thanks for reaching out. It&apos;s in my inbox now, and I usually reply within a day.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-4 text-sm font-medium text-neutral-500 underline-offset-2 hover:text-foreground hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
              {/* Spam trap: hidden from people, filled in by bots. */}
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Name" error={errors.name} icon={<UserRound />}>
                  <input
                    className={inputCls}
                    value={f.name}
                    onChange={set('name')}
                    placeholder="What should I call you?"
                    autoComplete="name"
                    maxLength={80}
                    aria-invalid={Boolean(errors.name)}
                  />
                </Field>
                <Field label="Phone" error={errors.phone} icon={<Phone />}>
                  <input
                    className={inputCls}
                    value={f.phone}
                    onChange={set('phone')}
                    placeholder="Number with country code"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={20}
                    aria-invalid={Boolean(errors.phone)}
                  />
                </Field>
              </div>

              <Field label="Email" error={errors.email} icon={<Mail />}>
                <input
                  className={inputCls}
                  value={f.email}
                  onChange={set('email')}
                  placeholder="Where should I reply?"
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  aria-invalid={Boolean(errors.email)}
                />
              </Field>

              <Field
                label="Message"
                error={errors.message}
                icon={<MessageCircle />}
                right={
                  <span className="text-xs font-normal text-neutral-500 tabular-nums">
                    {f.message.length}/{MAX}
                  </span>
                }
              >
                <textarea
                  className={cn(inputCls, 'h-auto min-h-40 resize-y py-4 leading-6')}
                  value={f.message}
                  onChange={set('message')}
                  placeholder="What are you building, and where could I help?"
                  rows={6}
                  aria-invalid={Boolean(errors.message)}
                />
              </Field>

              {status === 'error' && (
                <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm leading-6">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-500" />
                  <span>
                    Couldn&apos;t send that just now. Please try again, or{' '}
                    <a href={mailtoFallback} className="font-medium underline underline-offset-2">
                      email me directly
                    </a>
                    .
                  </span>
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group flex h-14 w-full items-center justify-between rounded-xl bg-neutral-900 px-6 text-[15px] font-medium text-white transition-all hover:bg-neutral-800 active:translate-y-px disabled:cursor-wait disabled:opacity-70 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
                {status === 'sending' ? (
                  <Loader2 className="size-5 animate-spin" />
                ) : (
                  <ArrowUpRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </button>
            </form>
          )}
        </section>

        <QuoteCard page="contact" className="mt-20" />
      </main>
    </>
  )
}
