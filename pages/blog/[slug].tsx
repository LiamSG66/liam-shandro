import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '../../components/Layout';
import { SEO } from '../../components/SEO';
import { getAllPosts, getPostBySlug } from '../../lib/md';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPosts();
  const paths = posts.map((p) => ({ params: { slug: p.slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const { meta, contentHtml } = await getPostBySlug(String(params?.slug || ''));
  return { props: { meta, contentHtml } };
};

export default function BlogPost({ meta, contentHtml }: any) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://liamshandro.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://liamshandro.com/blog' },
      { '@type': 'ListItem', position: 3, name: meta.title, item: `https://liamshandro.com/blog/${meta.slug}` },
    ],
  };
  return (
    <Layout>
      <SEO title={meta.title} description={meta.description} canonical={`https://liamshandro.com/blog/${meta.slug}`} jsonLd={jsonLd} />
      <article className="container-narrow py-16 prose prose-gray max-w-none">
        <h1>{meta.title}</h1>
        <p className="text-sm text-gray-500">{new Date(meta.date).toLocaleDateString()}</p>
        <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </article>
    </Layout>
  );
}
