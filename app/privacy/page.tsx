import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { COMPANY_NAME, EMAIL, PHONE, ADDRESS } from '@/lib/constants'
import { breadcrumbSchema, buildSeoUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: `Privacy Policy | [COMPANY_NAME]`,
  description:
    'Privacy Policy for [COMPANY_NAME]. Learn how we collect, use, and protect your personal data.',
  alternates: {
    canonical: '/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <main>
      <JsonLd
        id="privacy-breadcrumb-schema"
        data={breadcrumbSchema([
          { name: 'Home', url: buildSeoUrl('/') },
          { name: 'Privacy Policy', url: buildSeoUrl('/privacy') },
        ])}
      />
      <section>
        <p>Legal</p>
        <h1>Privacy Policy</h1>
        <p>Last updated: [DATE]</p>

        <div>
          <section>
            <h2>Who we are</h2>
            <p>
              {COMPANY_NAME} provides [SERVICE_TYPE] services. This policy explains how we handle
              personal data submitted through this website.
            </p>
          </section>

          <section>
            <h2>What information we collect</h2>
            <ul>
              <li>Contact details you provide, such as your name, phone number, and email address.</li>
              <li>Details you share when making an enquiry or requesting a quote.</li>
              <li>Basic website usage data where applicable (for example, analytics).</li>
            </ul>
          </section>

          <section>
            <h2>How we use your information</h2>
            <ul>
              <li>To respond to enquiries and provide quotes.</li>
              <li>To arrange and deliver our services.</li>
              <li>To manage records, invoicing, and customer support.</li>
              <li>To improve our website and services.</li>
            </ul>
          </section>

          <section>
            <h2>Lawful basis</h2>
            <p>
              We process personal data where necessary to take steps at your request before entering
              a contract, to perform a contract, to comply with legal obligations, and where we have
              a legitimate interest in running and improving our business.
            </p>
          </section>

          <section>
            <h2>How long we keep data</h2>
            <ul>
              <li>
                <strong>Enquiries where no work follows:</strong> we retain your contact details for
                up to 12 months, after which they are deleted.
              </li>
              <li>
                <strong>Completed projects:</strong> records including invoices and correspondence
                are kept for 7 years to meet accounting and tax requirements, then securely deleted.
              </li>
            </ul>
          </section>

          <section>
            <h2>Who we share your data with</h2>
            <p>
              We do not sell or rent your personal data. We share it only with trusted service
              providers where necessary to operate our business:
            </p>
            <ul>
              <li>
                <strong>Vercel Inc.</strong> — our website is hosted on Vercel&apos;s
                infrastructure. Vercel Web Analytics does not use cookies or store any personally
                identifiable data — all visitor data is aggregated and anonymous by design.
              </li>
              <li>
                <strong>Resend:</strong> quote form submissions are delivered via Resend&apos;s
                email API.
              </li>
              {/* Add or remove service providers as appropriate */}
            </ul>
          </section>

          <section>
            <h2>Your rights</h2>
            <p>
              Under applicable data protection law, you may have rights to access, correct, erase,
              restrict, or object to certain processing of your personal data. To exercise your
              rights, contact us using the details below.
            </p>
          </section>

          <section>
            <h2>Contact us</h2>
            <p>If you have questions about this policy or your data, contact us:</p>
            <p>Email: {EMAIL}</p>
            <p>Phone: {PHONE}</p>
            <p>Address: {ADDRESS}</p>
          </section>

          <section>
            <h2>Complaints</h2>
            <p>
              If you are unhappy with how your data is handled, you have the right to complain to
              your local data protection authority. {/* e.g. the ICO at ico.org.uk for UK businesses */}
            </p>
          </section>
        </div>
      </section>
    </main>
  )
}
