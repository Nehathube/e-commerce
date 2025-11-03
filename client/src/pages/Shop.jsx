import React from "react";
import { NavLink } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const filterTabs = ["All", "Women", "Men", "Clothing", "Tops", "T-Shirts"];
const tabRoutes = {
  All: "/shop",
  Women: "/women",
  Men: "/men",
  Clothing: "/clothing",
  Tops: "/tops",
  "T-Shirts": "/t-shirts",
};
const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low"];

const sidebarCollections = [
  {
    title: "Outerwear",
    description: "Thermal shells, quilted liners, and commuter-ready trenches.",
  },
  {
    title: "Footwear",
    description: "Lightweight silhouettes crafted with recycled textiles.",
  },
  {
    title: "Accessories",
    description: "Adaptive carry, modular organizers, and daily essentials.",
  },
];

const lookbook = {
  title: "Chromatic Reverie",
  description:
    "Discover tonal gradients and graphic accents designed in collaboration with artist Miri Okada.",
};

const categoryDescriptions = {
  Women:
    "Explore sculpted tailoring, fluid dresses, and iridescent layers exclusively designed for her signature look.",
  Men: "Performance-driven silhouettes and elevated basics engineered for pace-setting days and nights.",
  Clothing:
    "Curate a modular wardrobe with adaptive fabrics and versatile pieces styled for every modern narrative.",
  Tops:
    "Statement knits, polished shirts, and luminous finishes made to anchor your seasonal rotation.",
  "T-Shirts": "Premium cotton and technical blends reimagined with graphic accents and seamless comfort.",
};

const productCatalog = [
  {
    id: 1,
    name: "Orbit Quilted Coat",
    price: 220,
    originalPrice: 268,
    rating: 4.9,
    isSale: true,
    categories: ["Women", "Clothing"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=625&fit=crop",
  },
  {
    id: 2,
    name: "Studio Knit Hoodie",
    price: 118,
    rating: 4.7,
    isNew: true,
    categories: ["Women", "Men", "Clothing", "Tops"],
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=625&fit=crop",
  },
  {
    id: 3,
    name: "Velocity Runner Sneakers",
    price: 132,
    rating: 4.6,
    isSale: true,
    categories: ["Men", "Clothing"],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=625&fit=crop",
  },
  {
    id: 4,
    name: "Lumina Rib Set",
    price: 156,
    rating: 4.5,
    isNew: true,
    categories: ["Women", "Clothing", "Tops"],
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=625&fit=crop",
  },
  {
    id: 5,
    name: "Prism Platform Boots",
    price: 189,
    originalPrice: 229,
    rating: 4.6,
    isSale: true,
    categories: ["Women", "Clothing"],
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=625&fit=crop",
  },
  {
    id: 6,
    name: "Aero Panel Trousers",
    price: 140,
    rating: 4.4,
    categories: ["Men", "Clothing"],
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=625&fit=crop",
  },
  {
    id: 7,
    name: "Signal Graphic Tee",
    price: 68,
    rating: 4.5,
    isNew: true,
    categories: ["Men", "Clothing", "T-Shirts"],
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&h=625&fit=crop",
  },
  {
    id: 8,
    name: "Lumina Cloud Tee",
    price: 74,
    rating: 4.7,
    categories: ["Women", "Tops", "T-Shirts", "Clothing"],
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=625&fit=crop",
  },
];

export default function Shop({ category }) {
  const activeTab = category ?? "All";
  const heroLabel = category ?? "The Shop";
  const heroTitle = category
    ? `${category} essentials curated for 2025`
    : "Curated goods for daily rituals";
  const heroDescription = category
    ? categoryDescriptions[category] ?? categoryDescriptions.Clothing
    : "Explore modular layers, mindful home objects, and quietly bold accessories sourced from global artisans.";
  const filteredProducts =
    category && category !== "All"
      ? productCatalog.filter((product) => product.categories.includes(category))
      : productCatalog;

  return (
    <section className="mx-auto max-w-7xl space-y-12 py-6">
      <div className="rounded-[32px] border border-dark/10 bg-white p-10 shadow-lg shadow-dark/5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.45em] text-primary">
              {heroLabel}
            </span>
            <h1 className="text-3xl font-bold text-dark sm:text-4xl">{heroTitle}</h1>
            <p className="max-w-2xl text-sm text-dark/70 sm:text-base">{heroDescription}</p>
          </div>
          <button className="inline-flex items-center justify-center rounded-full border border-dark/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.4em] text-dark transition hover:border-primary hover:text-primary">
            Styling support
          </button>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-[0.4fr_1fr]">
        <aside className="flex flex-col gap-6 rounded-[28px] border border-dark/10 bg-white p-6 shadow-sm">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.45em] text-secondary">
              Collections
            </span>
            <h3 className="text-lg font-semibold text-dark">Shop by mood</h3>
            <p className="text-sm text-dark/70">
              Build your edit with tonal palettes and intentionally designed textures.
            </p>
          </div>
          <ul className="space-y-4">
            {sidebarCollections.map((collection) => (
              <li
                key={collection.title}
                className="rounded-2xl border border-dark/10 bg-light p-4 transition hover:border-secondary hover:bg-white"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.4em] text-dark/60">
                  {collection.title}
                </div>
                <p className="mt-3 text-sm text-dark/70">{collection.description}</p>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-secondary/20 bg-secondary/10 p-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.45em] text-dark">
              Lookbook
            </span>
            <h4 className="mt-4 text-base font-semibold text-dark">{lookbook.title}</h4>
            <p className="mt-2 text-sm text-dark/70">{lookbook.description}</p>
            <button className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.4em] text-secondary hover:text-primary">
              View lookbook
              <span aria-hidden>→</span>
            </button>
          </div>
        </aside>

        <div className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => (
                <NavLink
                  key={tab}
                  to={tabRoutes[tab]}
                  className={({ isActive }) =>
                    `inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] transition ${
                      isActive || tab === activeTab
                        ? "bg-primary text-white shadow-md shadow-primary/30"
                        : "border border-dark/15 text-dark/70 hover:border-primary hover:text-primary"
                    }`
                  }
                >
                  {tab}
                </NavLink>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-dark/60">
              <span className="uppercase tracking-[0.4em]">Sort</span>
              <div className="flex items-center gap-2 rounded-full border border-dark/15 bg-light px-3 py-2">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`text-[11px] font-semibold uppercase tracking-[0.4em] transition ${
                      option === "Featured" ? "text-secondary" : "text-dark/50 hover:text-primary"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map(({ id, ...product }) => (
              <ProductCard key={id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
