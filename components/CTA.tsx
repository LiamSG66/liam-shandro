export default function CTA() {
  return (
    <section className="container-wide section">
      <div className="glass rounded-xl p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="text-xs tracking-widest uppercase text-soft/70">Top AI Sales Training • Est. 2025</div>
          <h2 className="mt-2 text-2xl font-semibold text-white">Turn conversations into conversions.</h2>
          <p className="text-muted mt-1">Join the Academy or work 1:1 to build pipeline and close with confidence.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href="https://www.skool.com/asa/join" className="btn btn-primary shadow-lux">Join AI Sales Academy</a>
          <button
            className="btn btn-secondary"
            data-cal-link="liam-shandro-cqujen/1-on-1-coaching"
            data-cal-namespace="1-on-1-coaching"
            data-cal-config='{"layout":"month_view","theme":"dark"}'
          >
            Work with Liam 1:1
          </button>
        </div>
      </div>
    </section>
  );
}
