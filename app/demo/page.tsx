import type { Metadata } from 'next'
import { QuipuDemoEmbed } from 'app/components/quipu-demo-embed'
import { QUIPU_DEMO_URL } from 'app/config'

export const metadata: Metadata = {
  title: 'Interactive Demo',
  robots: {
    index: false,
    follow: false,
  },
}

export default function DemoPage() {
  return <QuipuDemoEmbed src={QUIPU_DEMO_URL} mode="fullscreen" />
}
