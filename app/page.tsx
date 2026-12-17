import { HomeSections } from 'app/components/home-sections'
import { QuipuDemoEmbed } from 'app/components/quipu-demo-embed'
import { QUIPU_DEMO_URL } from 'app/config'

export default function Page() {
  return (
    <section>
      <h1 className="page-title mb-4 text-center">A space to think.</h1>
      <p className="mx-auto mb-10 max-w-[54ch] text-balance text-center text-lg leading-7 text-muted-foreground">
        Read, connect ideas, and deepen your understanding in a flexible workspace built for thinking.
      </p>
      <QuipuDemoEmbed src={QUIPU_DEMO_URL} />
      <HomeSections />
    </section>
  )
}
