// Required environment variables (set in .env.local or your hosting provider):
//
//   RESEND_API_KEY  — your Resend API key (https://resend.com/api-keys)
//                    e.g. re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
//
//   FROM_EMAIL      — the verified sender address for outbound emails.
//                    Must belong to a domain you have verified in Resend.
//                    e.g. no-reply@yourdomain.com
//                    Falls back to 'onboarding@resend.dev' (Resend sandbox) if not set.
//
// The recipient address is read from EMAIL in lib/constants.ts.

import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { EMAIL } from '@/lib/constants'

const MIN_SUBMISSION_AGE_MS = 3000
const MAX_NAME_LENGTH = 120
const MAX_PHONE_LENGTH = 40
const MAX_EMAIL_LENGTH = 254
const MAX_SERVICE_LENGTH = 80
const MAX_MESSAGE_LENGTH = 2000

function asTrimmedString(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;'
      case '<':
        return '&lt;'
      case '>':
        return '&gt;'
      case '"':
        return '&quot;'
      case "'":
        return '&#39;'
      default:
        return character
    }
  })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const name = asTrimmedString(body?.name)
    const phone = asTrimmedString(body?.phone)
    const email = asTrimmedString(body?.email)
    const service = asTrimmedString(body?.service)
    const message = asTrimmedString(body?.message)
    const honeypot = asTrimmedString(body?.website)
    const submittedAt = Number(body?.submittedAt)

    const origin = req.headers.get('origin')
    if (origin && origin !== req.nextUrl.origin) {
      return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
    }

    if (honeypot) {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
    }

    if (!Number.isFinite(submittedAt) || Date.now() - submittedAt < MIN_SUBMISSION_AGE_MS) {
      return NextResponse.json({ error: 'Please try again in a moment.' }, { status: 429 })
    }

    if (!name || !phone || !service) {
      return NextResponse.json(
        { error: 'Name, phone and service are required.' },
        { status: 400 }
      )
    }

    if (
      name.length > MAX_NAME_LENGTH ||
      phone.length > MAX_PHONE_LENGTH ||
      email.length > MAX_EMAIL_LENGTH ||
      service.length > MAX_SERVICE_LENGTH ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json({ error: 'Invalid form submission.' }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'RESEND_API_KEY is not configured.' },
        { status: 500 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL ?? 'onboarding@resend.dev',
      to: EMAIL,
      subject: `New quote request - ${service} - ${name}`,
      html: `
        <h2>New quote request</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email || 'Not provided')}</p>
        <p><strong>Service:</strong> ${escapeHtml(service)}</p>
        <p><strong>Message:</strong> ${escapeHtml(message || 'None')}</p>
      `,
    })

    if (error) {
      console.error('Resend delivery error:', error)

      return NextResponse.json(
        { error: error.message || 'Email delivery failed.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Quote form error:', err)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
