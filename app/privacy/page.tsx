import type { Metadata } from 'next'
import { QUIPU_SUPPORT_EMAIL } from 'app/config'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Quipu handles information when you visit the website, purchase a license, or use the desktop application.',
}

export default function Page() {
  return (
    <article className="reading-column prose">
      <h1>Privacy Policy</h1>
      <p>Last updated: December 17, 2026</p>
      <p>
        Quipu is an independently developed, local-first tool for reading and
        thinking. We respect your privacy and believe your data belongs to you.
      </p>

      <h2>Your Data</h2>
      <p>
        Your notes, books, highlights, whiteboards, and other content are stored
        locally on your device.
      </p>
      <p>
        Quipu does not collect telemetry or track your activity within the
        desktop application.
      </p>
      <p>License activation is performed entirely offline.</p>

      <h2>Website Analytics</h2>
      <p>
        Our website uses Google Analytics to understand website usage and
        improve the visitor experience. Google Analytics may use cookies and
        collect information about your visits, browser, and device.
      </p>
      <p>
        Learn more in{' '}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google&apos;s Privacy Policy
        </a>
        .
      </p>

      <h2>Payments</h2>
      <p>
        Purchases are handled by Creem, our Merchant of Record. We do not
        directly collect or store your payment card information.
      </p>
      <p>
        We may receive your email address and order information to deliver your
        license, provide support, and process refunds.
      </p>
      <p>
        Learn more in{' '}
        <a
          href="https://www.creem.io/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Creem&apos;s Privacy Policy
        </a>
        .
      </p>

      <h2>Third-Party Services</h2>
      <p>
        AI features are optional. When you use AI, relevant content may be sent
        to your configured AI provider or agent.
      </p>
      <p>
        Web search, embedded content, and software updates may also connect to
        external services. These services are governed by their respective
        privacy policies.
      </p>

      <h2>Personal Information</h2>
      <p>
        We use purchase and support information to fulfill our obligations,
        assist users, and comply with applicable laws. We retain this
        information only as long as necessary for these purposes.
      </p>
      <p>We do not sell your personal information.</p>
      <p>
        Subject to applicable law, you may request access to, correction of, or
        deletion of your personal information.
      </p>

      <h2>Contact</h2>
      <p>
        If you have any questions or privacy requests, please contact us at:{' '}
        <a href={`mailto:${QUIPU_SUPPORT_EMAIL}`}>{QUIPU_SUPPORT_EMAIL}</a>
      </p>
    </article>
  )
}
