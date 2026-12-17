import { BlogPosts } from 'app/components/posts'
import { site } from 'app/config'

export const metadata = {
  title: 'Blog',
  description: `News and updates from the ${site.name} team.`,
}

export default function Page() {
  return (
    <section className="reading-column">
      <h1 className="page-title mb-8">My Blog</h1>
      <BlogPosts />
    </section>
  )
}
