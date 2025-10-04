import Layout from '../components/Layout';
import { SEO } from '../components/SEO';
import Script from 'next/script';

export default function Coaching() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://liamshandro.com' },
      { '@type': 'ListItem', position: 2, name: 'Coaching', item: 'https://liamshandro.com/coaching' },
    ],
  };

  return (
    <Layout>
      <SEO
        title="1:1 Coaching — Build Leverage, Close Faster | Liam Shandro"
        description="Private coaching to design lean systems, automate pipeline, and master high-conversion sales. Book your session."
        canonical="https://liamshandro.com/coaching"
        jsonLd={jsonLd}
      />

      {/* Load Cal.com embed runtime */}
      <Script
        id="cal-embed-loader"
        src="https://app.cal.com/embed/embed.js"
        strategy="afterInteractive"
      />
      {/* Initialize namespace and UI theme/config */}
      <Script id="cal-embed-init" strategy="afterInteractive">
        {`
          (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
          Cal("init", "1-on-1-coaching", {origin:"https://app.cal.com"});
          Cal.ns["1-on-1-coaching"]("ui", {"theme":"dark","cssVarsPerTheme":{"light":{"cal-brand":"#991e1e"},"dark":{"cal-brand":"#6f0d0d"}},"hideEventTypeDetails":false,"layout":"month_view"});
        `}
      </Script>

      {/* Hero/Intro */}
      <section className="container-narrow section text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white">Private Coaching with Liam</h1>
        <p className="mt-4 text-soft/90 max-w-2xl mx-auto">
          Design lean systems, automate your lead flow, and close deals with confidence. This is bespoke mentorship focused on outcomes.
        </p>
        <div className="mt-6 flex justify-center">
          <button
            className="btn btn-primary animate-pulseGlow"
            data-cal-link="liam-shandro-cqujen/1-on-1-coaching"
            data-cal-namespace="1-on-1-coaching"
            data-cal-config='{"layout":"month_view","theme":"dark"}'
          >
            Book 1:1 Coaching
          </button>
        </div>
      </section>

      {/* What we do */}
      <section className="container-wide section grid md:grid-cols-2 gap-6">
        <div className="glass p-6 md:p-8">
          <h2 className="text-xl font-semibold text-white">What You Get</h2>
          <ul className="mt-4 space-y-2 text-soft/90">
            <li>• Clarity: priorities, outcomes, and cadence</li>
            <li>• Systems: lean workflows that remove friction</li>
            <li>• Pipeline: automated outreach and appointment setting</li>
            <li>• Sales: NEPQ-style conversations that convert</li>
          </ul>
        </div>
        <div className="glass p-6 md:p-8">
          <h2 className="text-xl font-semibold text-white">Results</h2>
          <ul className="mt-4 space-y-2 text-soft/90">
            <li>• Booked 137 calls in 30 days</li>
            <li>• +62% increase in close rate</li>
            <li>• 48% faster time-to-first-meeting</li>
          </ul>
        </div>
      </section>

      {/* Secondary CTA */}
      <section className="container-narrow section text-center">
        <div className="glass p-6 md:p-8">
          <h2 className="text-2xl font-bold text-white">Ready to move?</h2>
          <p className="mt-2 text-soft/90">Click below to open the scheduler and book your session.</p>
          <div className="mt-6">
            <button
              className="btn btn-secondary"
              data-cal-link="liam-shandro-cqujen/1-on-1-coaching"
              data-cal-namespace="1-on-1-coaching"
              data-cal-config='{"layout":"month_view","theme":"dark"}'
            >
              Open Scheduler
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
