import type { Metadata } from 'next'
import { QUIPU_SUPPORT_EMAIL } from 'app/config'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms for purchasing and using Quipu, including the lifetime license, refunds, and your content.',
}

export default function Page() {
  return (
    <article className="reading-column prose">
      <h1>Terms of Service</h1>
      <p>Last updated: December 17, 2026</p>
      <p>
        These Terms govern your use of Quipu, an independently developed
        software product. By purchasing or using Quipu, you agree to the
        following terms.
      </p>

      <h2>Lifetime License</h2>
      <p>
        A one-time purchase grants you a lifetime license to use Quipu.
      </p>
      <p>You may:</p>
      <ul className="my-4 space-y-2">
        <li>Use Quipu on any number of your own devices.</li>
        <li>Use Quipu for personal, educational, or commercial purposes.</li>
        <li>
          Receive all future software versions and local features at no
          additional cost.
        </li>
      </ul>
      <p>
        Future optional cloud services are not included and may be charged
        separately.
      </p>
      <p>
        Your license is for your own use and may not be resold or distributed to
        others without permission.
      </p>
      <p>
        A lifetime license does not guarantee indefinite development or support.
      </p>

      <h2>Payments and Refunds</h2>
      <p>
        Purchases are handled by Creem and are subject to{' '}
        <a
          href="https://www.creem.io/buyer-terms"
          target="_blank"
          rel="noopener noreferrer"
        >
          Creem&apos;s Buyer Terms
        </a>
        .
      </p>
      <p>
        We offer a 7-day, no-questions-asked, full refund. To request a refund,
        simply contact us by email within seven days of your purchase.
      </p>
      <p>
        Upon receiving a refund, your license to use Quipu terminates. Your
        local files will not be deleted.
      </p>

      <h2>Your Data</h2>
      <p>
        Your data belongs to you. Quipu does not claim ownership of your
        content.
      </p>
      <p>
        You retain ownership of your files even if you stop using Quipu or if
        Quipu is discontinued.
      </p>
      <p>We recommend regularly backing up your important files.</p>

      <h2>Third-Party Services</h2>
      <p>
        Third-party AI providers and other external services are subject to
        their own terms and pricing. You are responsible for any associated
        costs.
      </p>
      <p>
        Quipu does not guarantee their availability or the accuracy of
        AI-generated content.
      </p>

      <h2>Liability</h2>
      <p>
        Quipu is provided &quot;as is&quot; to the extent permitted by
        applicable law. We strive to provide reliable software but cannot
        guarantee that it will be free of errors or interruptions.
      </p>
      <p>
        Nothing in these terms limits your mandatory consumer rights under
        applicable law.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may update these terms from time to time. Updates will not reduce
        the lifetime license rights already granted to you, except where
        required by law.
      </p>

      <h2>Contact</h2>
      <p>
        For questions, support, or refund requests, please contact us at:{' '}
        <a href={`mailto:${QUIPU_SUPPORT_EMAIL}`}>{QUIPU_SUPPORT_EMAIL}</a>
      </p>
    </article>
  )
}
