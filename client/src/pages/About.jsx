import React from "react";

const values = [
  {
    title: "Sustainable fibers",
    description: "We select regenerative and recycled materials, partnering with mills that prioritize water stewardship and ethical production.",
  },
  {
    title: "Inclusive sizing",
    description: "Every silhouette is engineered with adaptive grading and mindful tailoring so every body can wear the collection with confidence.",
  },
  {
    title: "Global artisans",
    description: "We collaborate with ateliers across Melbourne, Seoul, and Copenhagen to fuse craftsmanship with future-ready design.",
  },
];

const highlights = [
  { metric: "2015", label: "Founded in Melbourne" },
  { metric: "80K", label: "Community members" },
  { metric: "92%", label: "Eco-certified fabrics" },
];

const stories = [
  {
    heading: "Design for lived moments",
    copy: "Each drop begins with researching real wardrobes. We prototype for commuting, celebrations, and everything in between, ensuring versatility is sewn into every seam.",
  },
  {
    heading: "Technology meets tradition",
    copy: "Laser-cut precision and hand-finished detailing work in harmony, delivering pieces that endure seasons without losing their expressive edge.",
  },
];

export default function About() {
  return (
    <section className="space-y-16 py-10">
      <div className="rounded-[36px] border border-dark/10 bg-gradient-to-r from-dark via-secondary to-primary p-10 text-light shadow-xl sm:p-14">
        <div className="max-w-3xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.45em]">
            About Us
          </span>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            Fashioned for tomorrow&apos;s icons and the planet we share
          </h1>
          <p className="text-sm text-light/80 sm:text-base">
            Bstore curates elevated essentials that marry performance and poetry. From concept sketch to packaged order, we design every step to minimize impact and maximize joy.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center">
              <div className="text-2xl font-semibold text-white sm:text-3xl">{item.metric}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.4em] text-light/70">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 rounded-[32px] border border-dark/10 bg-white p-8 shadow-lg shadow-dark/5">
          <h2 className="text-2xl font-semibold text-dark">Our values</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="space-y-3">
                <h3 className="text-lg font-semibold text-dark">{value.title}</h3>
                <p className="text-sm text-dark/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-[32px] border border-dark/10 bg-light p-8 shadow-inner">
          {stories.map((story) => (
            <div key={story.heading} className="space-y-3">
              <h3 className="text-lg font-semibold text-dark">{story.heading}</h3>
              <p className="text-sm text-dark/70">{story.copy}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-secondary/20 bg-secondary/10 p-6 text-sm text-dark">
            <div className="h-32 w-full overflow-hidden rounded-xl bg-light mb-4">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=400&fit=crop" alt="Capsule wardrobe" className="h-full w-full object-cover" />
            </div>
            Join styling sessions, sustainability forums, and capsule previews curated exclusively for the Bstore collective.
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {[
          {
            label: "Styling labs",
            image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=400&fit=crop",
          },
          {
            label: "Circular program",
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&h=400&fit=crop",
          },
          {
            label: "In-store ateliers",
            image: "https://images.unsplash.com/photo-1633655442432-620aa55d7ac1?w=500&h=400&fit=crop",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="overflow-hidden rounded-3xl border border-dark/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="h-40 w-full overflow-hidden bg-light">
              <img src={item.image} alt={item.label} className="h-full w-full object-cover" />
            </div>
            <div className="p-6 text-center">
              <div className="text-lg font-semibold text-dark">{item.label}</div>
              <p className="mt-2 text-sm text-dark/70">
                Experience the world of Bstore through immersive fittings, repair bars, and limited edition showcases.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
