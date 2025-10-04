import { GetStaticProps } from 'next';
import Layout from '../components/Layout';
import { SEO } from '../components/SEO';

export const getStaticProps: GetStaticProps = async () => {
  return { props: {} };
};

export default function ASA() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://liamshandro.com' },
      { '@type': 'ListItem', position: 2, name: 'ASA', item: 'https://liamshandro.com/asa' },
    ],
  };

  return (
    <Layout>
      <SEO title="ASA" description="Operator community focused on shipping smarter together." canonical="https://liamshandro.com/asa" jsonLd={jsonLd} />
      <section className="container-narrow py-16">
        <h1 className="text-3xl font-bold">ASA</h1>
        <p className="mt-4 text-gray-700">You should be redirected to the ASA Skool. If not, use the link below.</p>
        <a className="mt-6 inline-block px-5 py-3 bg-brand text-white rounded-md" href="https://www.skool.com/asa/join">Go to ASA</a>
      </section>
    </Layout>
  );
}
