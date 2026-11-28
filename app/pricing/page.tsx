import type { Metadata } from 'next'
import { BadgeCheckIcon } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from 'app/components/ui/accordion'
import { Alert, AlertDescription, AlertTitle } from 'app/components/ui/alert'
import { Button } from 'app/components/ui/button'
import { QUIPU_CHECKOUT_URL, QUIPU_SUPPORT_EMAIL } from 'app/config'

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Buy a Quipu lifetime license for $9.99 with a 7-day money-back guarantee. See how to activate your license and how to get support.',
}

export default function Page() {
  return (
    <div className="flex flex-col gap-16">
      <section aria-label="Pricing">
        <Alert className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 gap-2.5">
            <BadgeCheckIcon className="mt-0.5 size-4 shrink-0" />
            <div className="min-w-0">
              <AlertTitle className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-base font-semibold tracking-tight">$9.99</span>
                <span>Lifetime License.</span>
              </AlertTitle>
              <AlertDescription>
                7-Day Money-Back Guarantee — No Questions Asked.
              </AlertDescription>
            </div>
          </div>
          <Button asChild className="shrink-0 self-start sm:self-center">
            <a
              href={QUIPU_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy Now
            </a>
          </Button>
        </Alert>
      </section>

      <section aria-labelledby="how-to-activate">
        <h2
          id="how-to-activate"
          className="mb-4 text-xl font-semibold tracking-tight"
        >
          How to Activate
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-neutral-800 marker:text-neutral-500 dark:text-neutral-200 dark:marker:text-neutral-400">
          <li>Your license key will be sent to the email address you entered at checkout.</li>
          <li>
            Download <code className="font-mono text-[0.95em]">Quipu.license</code> from the
            email.
          </li>
          <li>
            Open Quipu and select <code className="font-mono text-[0.95em]">Quipu.license</code>{' '}
            to activate.
          </li>
        </ol>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-xl font-semibold tracking-tight">
          FAQ
        </h2>
        <Accordion>
          <AccordionItem value="refunds">
            <AccordionTrigger>Do you offer refunds?</AccordionTrigger>
            <AccordionContent>
              Yes. We offer a 7-day, no-questions-asked money-back guarantee. If Quipu
              isn't right for you, reach out within 7 days of purchase for a full refund.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="devices">
            <AccordionTrigger>How many devices can I activate?</AccordionTrigger>
            <AccordionContent>
              There is no limit. You can activate and use your license across all of your
              personal devices.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="support">
            <AccordionTrigger>How can I get support?</AccordionTrigger>
            <AccordionContent>
              If you have any questions or need help with activation, contact us at{' '}
              <a href={`mailto:${QUIPU_SUPPORT_EMAIL}`}>{QUIPU_SUPPORT_EMAIL}</a>.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  )
}
