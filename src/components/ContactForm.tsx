import { useId, useState } from 'react'
import { AlertCircle, Check, ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { site } from '@/data/site'
import { sendMessage } from '@/lib/sendMessage'

type Errors = { name?: string; email?: string; message?: string }
type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'h-11 w-full rounded-md border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground'

/* The brief form on the Studio page. It validates, then delivers the message
   straight to the inbox (src/lib/sendMessage.ts), with a mailto fallback if
   sending fails. */
export function ContactForm() {
  const id = useId()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honey, setHoney] = useState('')

  function validate(): Errors {
    const next: Errors = {}
    if (name.trim().length < 2) next.name = 'A name, so I know who I am answering.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'An address I can reply to.'
    if (message.trim().length < 12) next.message = 'A sentence or two about the work.'
    return next
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    // Bots fill the hidden field; pretend it worked and send nothing.
    if (honey) return setStatus('sent')

    setStatus('sending')
    try {
      await sendMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        subject: `Studio brief from ${name.trim()}`,
        page: 'Studio page',
      })
      setStatus('sent')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  const mailtoFallback = `mailto:${site.email}?subject=${encodeURIComponent(
    `Hello from ${name.trim() || 'your site'}`,
  )}&body=${encodeURIComponent(message.trim())}`

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-xl border border-foreground/10 bg-background p-6 md:p-8">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-xl text-foreground">Message sent</h3>
        <p className="mt-2 max-w-[46ch] text-sm text-muted-foreground">
          Thanks, it&apos;s in my inbox now. I&apos;ll reply to the address you gave, usually within a day or two.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border border-foreground/10 bg-background p-5 md:p-7">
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
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <Label htmlFor={`${id}-name`} className="text-sm text-foreground">
            Your name
          </Label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={field}
            placeholder="Who is writing"
          />
          {errors.name && (
            <p id={`${id}-name-err`} className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>
        <div className="sm:col-span-1">
          <Label htmlFor={`${id}-email`} className="text-sm text-foreground">
            Your email
          </Label>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
            className={field}
            placeholder="name@example.com"
          />
          {errors.email && (
            <p id={`${id}-email-err`} className="mt-1.5 text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <Label htmlFor={`${id}-message`} className="text-sm text-foreground">
          What are you working on
        </Label>
        <Textarea
          id={`${id}-message`}
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-err` : `${id}-message-hint`}
          rows={5}
          className="mt-1 min-h-28 w-full rounded-md border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
            placeholder="A role, an app, or a page — one sentence is enough."
        />
        {errors.message ? (
          <p id={`${id}-message-err`} className="mt-1.5 text-xs text-destructive">
            {errors.message}
          </p>
        ) : (
          <p id={`${id}-message-hint`} className="mt-1.5 text-xs text-muted-foreground">
            Goes straight to my inbox — no email app needed.
          </p>
        )}
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-foreground">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          <span>
            Couldn&apos;t send that just now. Please try again, or{' '}
            <a href={mailtoFallback} className="font-medium underline underline-offset-2">
              email me directly
            </a>
            .
          </span>
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" className="h-12 px-5" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send the note'}
          {status === 'sending' ? <Loader2 className="animate-spin" aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        </Button>
        <p className="text-xs text-muted-foreground">
          Replies come from {site.email}, usually within a day or two.
        </p>
      </div>
    </form>
  )
}
