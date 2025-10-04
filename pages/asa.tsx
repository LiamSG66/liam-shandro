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

  const skoolUrl = 'https://www.skool.com/ai-sales-academy-9910/about';

  return (
    <Layout>
      <SEO
        title="AI Sales Academy (ASA)"
        description="Master AI sales psychology, join live trainings, and plug into a network of top AI closers."
        canonical="https://liamshandro.com/asa"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="container-wide section">
        <div className="max-w-3xl">
          <div className="text-xs tracking-widest uppercase text-soft/70">Top AI Sales Training • Est. 2025</div>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold display text-white">AI Sales Academy</h1>
          <p className="mt-4 text-soft/90 max-w-2xl">
            Learn how top operators sell AI — and turn conversations into cashflow. Inside ASA you’ll master proven frameworks,
            join weekly live sessions, and access scripts, templates, and deal reviews.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href={skoolUrl} className="btn btn-primary btn-sheen rounded-md" target="_blank" rel="noreferrer">
              Join ASA on Skool
            </a>
            <a href={skoolUrl} className="btn btn-secondary rounded-md" target="_blank" rel="noreferrer">
              Explore What’s Inside
            </a>
          </div>
          <div className="mt-4 text-xs text-soft/70">100+ members • Weekly live training • Scripts & breakdowns</div>
        </div>
      </section>

      <div className="container-wide"><div className="divider" /></div>

      {/* Inside ASA */}
      <section className="container-wide section">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass edge rounded-xl p-6">
            <h3 className="text-white font-semibold">Sales Frameworks</h3>
            <p className="mt-2 text-soft/90">NEPQ-style questioning, objection handling, and AI solution framing.</p>
          </div>
          <div className="glass edge rounded-xl p-6">
            <h3 className="text-white font-semibold">Live Trainings</h3>
            <p className="mt-2 text-soft/90">Weekly calls, roleplays, and real deal reviews with the community.</p>
          </div>
          <div className="glass edge rounded-xl p-6">
            <h3 className="text-white font-semibold">Assets & Scripts</h3>
            <p className="mt-2 text-soft/90">Discovery flows, offer templates, DM frameworks, and follow-up packs.</p>
          </div>
        </div>

        {/* Visual mockup placeholder */}
        <div className="mt-8 glass edge rounded-xl p-6">
          <div className="text-soft/80 text-sm">Preview</div>
          <div className="mt-2 aspect-[16/9] w-full rounded-lg bg-[rgba(255,255,255,0.03)] border border-glass flex items-center justify-center text-soft/60">
            Screenshots or module cards preview (add later)
          </div>
        </div>

        <div className="mt-8">
          <a href={skoolUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sheen rounded-md">
            Join the Academy
          </a>
          <div className="mt-2 text-xs text-soft/70">New member intake closing soon.</div>
        </div>
      </section>
    </Layout>
  );
}
