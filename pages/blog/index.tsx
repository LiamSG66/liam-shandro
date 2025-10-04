import Link from 'next/link';
import Layout from '../../components/Layout';
import { SEO } from '../../components/SEO';
import { getAllPosts, PostMeta } from '../../lib/md';

export async function getStaticProps() {
  const posts = await getAllPosts();
  return { props: { posts } };
}

export default function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://liamshandro.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://liamshandro.com/blog' },
    ],
  };

  return (
    <Layout>
      <SEO title="Blog" description="Thoughts on systems, shipping, and leverage." canonical="https://liamshandro.com/blog" jsonLd={jsonLd} />
      <section className="container-narrow py-16">
        <h1 className="text-3xl font-bold">Blog</h1>
        <ul className="mt-6 space-y-4">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link className="text-lg font-medium" href={`/blog/${p.slug}`}>{p.title}</Link>
              <p className="text-sm text-gray-600">{new Date(p.date).toLocaleDateString()}</p>
              {p.description && <p className="text-gray-700">{p.description}</p>}
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
