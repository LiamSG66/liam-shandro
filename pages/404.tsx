import Layout from '../components/Layout';
import { SEO } from '../components/SEO';

export default function NotFound() {
  return (
    <Layout>
      <SEO title="404 — Not found" description="This page could not be found." noIndex />
      <section className="container-narrow py-24 text-center">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="mt-2 text-gray-600">We couldn\'t find that page.</p>
        <div className="mt-8 flex gap-3 justify-center">
          <a className="px-5 py-3 bg-brand text-white rounded-md" href="/">Go home</a>
          <a className="px-5 py-3 border rounded-md" href="/coaching">Work with me</a>
        </div>
      </section>
    </Layout>
  );
}
