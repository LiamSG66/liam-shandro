import Layout from '../components/Layout';
import { SEO } from '../components/SEO';
import Testimonial from '../components/Testimonial';

export default function Home() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Liam Shandro',
      url: 'https://liamshandro.com',
      sameAs: [
        'https://www.linkedin.com/in/liamshandro',
        'https://x.com/liamshandro'
      ],
      jobTitle: 'Operator & Coach'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://liamshandro.com' }
      ]
    }
  ];

  const SKOOL_URL = 'https://www.skool.com/asa/join';
  const CALENDLY_URL = 'https://calendly.com/your-handle/intro';

  return (
    <Layout>
      <SEO
        title="Master AI Sales — Close Bigger Deals | Liam Shandro"
        description="Join the AI Sales Academy or book 1:1 coaching with Liam Shandro. Learn to sell AI with confidence, automate outreach, and scale appointments."
        canonical="https://liamshandro.com/"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="relative section">
        <div className="relative container-narrow text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white fade-in">
            Master AI Sales. Close Bigger Deals. Build Real Leverage.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-soft/90 max-w-2xl mx-auto fade-in" style={{ animationDelay: '80ms' }}>
            Join the #1 community for learning how to sell AI — or work 1:1 with me to scale your pipeline.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center fade-in" style={{ animationDelay: '140ms' }}>
            <a href={SKOOL_URL} className="btn btn-primary animate-pulseGlow">Join AI Sales Academy</a>
            <a href={CALENDLY_URL} className="btn btn-secondary">Book 1:1 Coaching</a>
          </div>
        </div>
      </section>

      {/* Authority */}
      <section className="section container-wide">
        <p className="text-center text-xs tracking-widest uppercase text-soft/70">Trusted by Founders, Closers, and AI Entrepreneurs</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="glass p-5 hover:translate-y-[-2px] transition-transform">
            <Testimonial quote="Turned conversations into conversions within weeks." author="D. Closer" />
          </div>
          <div className="glass p-5 hover:translate-y-[-2px] transition-transform">
            <Testimonial quote="Booked 100+ calls in our first month using his flows." author="E. Founder" />
          </div>
          <div className="glass p-5 hover:translate-y-[-2px] transition-transform">
            <Testimonial quote="Simple systems. Predictable pipeline. Real leverage." author="F. Operator" />
          </div>
        </div>
      </section>

      {/* Offer Overview */}
      <section className="section container-wide grid md:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h2 className="text-xl font-semibold text-white">What I Do</h2>
          <p className="mt-3 text-soft/90">
            I help founders and salespeople use AI to automate outreach, scale appointment setting, and master NEPQ-style sales. We’ll remove noise, focus on signal, and ship faster.
          </p>
        </div>
        <div className="glass p-6">
          <h2 className="text-xl font-semibold text-white">Results</h2>
          <ul className="mt-3 space-y-2 text-soft/90">
            <li>• Booked 137 sales calls in 30 days</li>
            <li>• Increased close rate by 62%</li>
            <li>• Reduced time-to-first-meeting by 48%</li>
          </ul>
        </div>
      </section>

      {/* ASA Section */}
      <section className="relative section">
        <div className="relative container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white">AI Sales Academy — Learn How to Sell AI</h2>
          <p className="mt-3 text-soft/90">
            Inside ASA, you’ll get tactical scripts, frameworks, and live training to sell AI solutions with confidence.
          </p>
          <div className="mt-6">
            <a href={SKOOL_URL} className="btn btn-primary">Join the Academy</a>
          </div>
        </div>
      </section>

      {/* 1:1 Coaching */}
      <section className="section container-narrow">
        <div className="glass p-6 md:p-8 text-center">
          <h2 className="text-2xl font-bold text-white">Private Coaching with Liam</h2>
          <p className="mt-3 text-soft/90">
            Want direct mentorship to build your offer, automate your lead flow, and close deals faster? Let’s work together.
          </p>
          <div className="mt-6">
            <a href={CALENDLY_URL} className="btn btn-secondary">Book Your Session</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
