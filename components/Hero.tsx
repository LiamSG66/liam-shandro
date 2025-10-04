export default function Hero() {
  return (
    <section className="container-wide py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Ship faster. Operate smarter.
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            I work with founders and operators to simplify systems, accelerate execution, and create leverage.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="/coaching" className="px-5 py-3 bg-brand text-white rounded-md">Work with me</a>
            <a href="/blog" className="px-5 py-3 border rounded-md">Read the blog</a>
          </div>
        </div>
        <div className="aspect-video bg-gray-100 rounded-lg" aria-hidden="true" />
      </div>
    </section>
  );
}
