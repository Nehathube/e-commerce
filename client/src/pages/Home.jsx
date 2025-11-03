import React from "react";
import ProductCard from "../components/ProductCard";

const newProducts = [
  {
    name: "Luminous Silk Blazer",
    price: 148.0,
    rating: 4.7,
    isNew: true,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=625&fit=crop",
  },
  {
    name: "Nova Knit Sweater",
    price: 98.0,
    rating: 4.6,
    isNew: true,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=625&fit=crop",
  },
  {
    name: "Aero Panel Trousers",
    price: 132.0,
    rating: 4.8,
    isNew: true,
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=625&fit=crop",
  },
  {
    name: "Halo Leather Tote",
    price: 210.0,
    rating: 4.5,
    isNew: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=625&fit=crop",
  },
];

const saleProducts = [
  {
    name: "Chromatic Wrap Dress",
    price: 124.0,
    originalPrice: 168.0,
    rating: 4.9,
    isSale: true,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=625&fit=crop",
  },
  {
    name: "Reflective Puffer Vest",
    price: 89.0,
    originalPrice: 129.0,
    rating: 4.5,
    isSale: true,
    image: "https://images.unsplash.com/photo-1706765779494-2705542ebe74?w=500&h=625&fit=crop",
  },
  {
    name: "Prism Platform Boots",
    price: 156.0,
    originalPrice: 199.0,
    rating: 4.6,
    isSale: true,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=625&fit=crop",
  },
  {
    name: "Velocity Denim Jacket",
    price: 145.0,
    originalPrice: 180.0,
    rating: 4.4,
    isSale: true,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=625&fit=crop",
  },
];

const featuredProducts = [
  {
    name: "Aurora Metallic Skirt",
    price: 118.0,
    rating: 4.8,
    isNew: true,
    isSale: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=625&fit=crop",
  },
  {
    name: "Sculpt Knit Midi",
    price: 160.0,
    rating: 4.7,
    isNew: true,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=625&fit=crop",
  },
  {
    name: "Gravity Lace Shirt",
    price: 104.0,
    rating: 4.6,
    isSale: true,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=625&fit=crop",
  },
  {
    name: "Pulse Jogger Set",
    price: 98.0,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=625&fit=crop",
  },
];

const bestsellerProducts = [
  {
    name: "Orbit Quilted Coat",
    price: 220.0,
    rating: 4.9,
    isSale: true,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=625&fit=crop",
  },
  {
    name: "Eclipse Satin Dress",
    price: 176.0,
    rating: 4.8,
    isNew: true,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=625&fit=crop",
  },
  {
    name: "Velocity Runner Sneakers",
    price: 132.0,
    rating: 4.7,
    isSale: true,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=625&fit=crop",
  },
  {
    name: "Serene Cashmere Scarf",
    price: 84.0,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=500&h=625&fit=crop",
  },
];

const productSections = [
  { title: "New Products", products: newProducts },
  { title: "Sale Products", products: saleProducts },
  { title: "Featured Products", products: featuredProducts },
  { title: "Bestsellers", products: bestsellerProducts },
];

const newsPosts = [
  {
    title: "Sustainable fibers redefining luxury basics",
    date: "March 8, 2025",
    description:
      "Explore how regenerative textiles and mindful manufacturing elevate the everyday wardrobe with enduring quality.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=400&fit=crop",
  },
  {
    title: "Night market capsule: behind the design",
    date: "March 2, 2025",
    description:
      "Step inside our studio to learn about the iridescent finishes and adaptive fits tailored for after-dark explorers.",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&h=400&fit=crop",
  },
  {
    title: "Layering essentials for the season ahead",
    date: "February 18, 2025",
    description:
      "From ribbed mock necks to weightless overcoats, discover the must-have layers to transition through spring in style.",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=400&fit=crop",
  },
];

const brands = ["AURORA", "LUMEN", "VEGA", "NOVA", "ECLIPSE", "PULSE"];

const SectionHeading = ({ title }) => (
  <div className="flex items-center justify-between gap-4">
    <h2 className="text-2xl font-bold text-dark sm:text-3xl">{title}</h2>
    <span className="hidden text-sm font-semibold text-primary hover:text-secondary sm:inline-flex cursor-pointer">
      View all →
    </span>
  </div>
);

const Home = () => {
  return (
    <div className="space-y-16 pb-16">
      {productSections.map((section) => (
        <section key={section.title} className="space-y-8">
          <SectionHeading title={section.title} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {section.products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </section>
      ))}

      <section className="space-y-8">
        <SectionHeading title="Latest News" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsPosts.map((post) => (
            <article
              key={post.title}
              className="flex h-full flex-col rounded-3xl border border-dark/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 h-40 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/20 via-light to-primary/20">
                {post.image ? (
                  <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm font-semibold uppercase tracking-widest text-dark/60">
                    Editorial
                  </div>
                )}
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary">{post.date}</span>
              <h3 className="mt-3 text-lg font-semibold text-dark">{post.title}</h3>
              <p className="mt-2 text-sm text-dark/70">{post.description}</p>
              <button className="mt-auto inline-flex w-max items-center gap-2 text-sm font-semibold text-secondary hover:text-primary">
                Read more
                <span aria-hidden>→</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading title="Brands we love" />
        <div className="overflow-hidden rounded-3xl border border-dark/10 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {brands.map((brand) => (
              <div
                key={brand}
                className="flex h-16 w-32 items-center justify-center rounded-2xl border border-dark/10 bg-light text-sm font-semibold uppercase tracking-[0.4em] text-dark/60 transition hover:border-secondary hover:text-secondary"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
