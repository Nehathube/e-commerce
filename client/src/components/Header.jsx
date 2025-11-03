import React from "react";
import { Link } from "react-router-dom";

const headerActions = [
  {
    label: "My Account",
    to: "/account",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" className="h-5 w-5">
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.166 0-6 1.684-6 4v.5a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V18c0-2.316-2.834-4-6-4Z"
        />
      </svg>
    ),
  },
  {
    label: "Wishlist",
    to: "/wishlist",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" className="h-5 w-5">
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20s-7-4.53-7-9.5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 7 2.5C19 15.47 12 20 12 20Z"
        />
      </svg>
    ),
  },
  {
    label: "Cart",
    to: "/cart",
    badge: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" className="h-5 w-5">
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 5h2l1 12h10l1-10H6"
        />
        <circle stroke="currentColor" cx="10" cy="19" r="1.5" />
        <circle stroke="currentColor" cx="16" cy="19" r="1.5" />
      </svg>
    ),
  },
];

const Header = () => {
  return (
    <section className="mt-8 space-y-8">
      <div className="rounded-[28px] border border-dark/10 bg-white p-6 shadow-lg shadow-dark/5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Link to="/" className="text-2xl font-black uppercase tracking-[0.4em] text-dark">
            Bstore
          </Link>
          <div className="relative flex w-full flex-1 items-center">
            <input
              type="search"
              placeholder="Search for new arrivals, brands, or collections"
              className="w-full rounded-full border border-dark/15 bg-light px-5 py-3 text-sm text-dark placeholder:text-dark/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <button className="absolute right-1 flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-secondary">
              <span>Search</span>
            </button>
          </div>
          <div className="flex items-center justify-end gap-3">
            {headerActions.map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="group relative inline-flex items-center gap-2 rounded-full border border-dark/10 bg-light px-4 py-2 text-sm font-semibold text-dark transition hover:border-primary hover:text-primary"
              >
                <span className="text-primary">{action.icon}</span>
                <span>{action.label}</span>
                {action.badge ? (
                  <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-dark shadow-sm">
                    {action.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-r from-dark via-secondary to-primary text-light shadow-xl">
        <div className="absolute inset-0">
          <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -right-12 bottom-10 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_60%)]" />
        </div>
        <div className="relative grid gap-12 p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-16">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-max items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.5em] text-light/80">
              New Season
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              2025
            </span>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              FASHION BOUTIQUE 2025
            </h1>
            <p className="max-w-xl text-base text-light/85 sm:text-lg">
              Discover the curated collection for the new season with modern silhouettes, sustainable fabrics, and signature Bstore craftsmanship.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-dark shadow-md transition hover:bg-white"
              >
                Shop Now
              </Link>
              <Link
                to="/about-us"
                className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-light transition hover:bg-white/10"
              >
                Our Story
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 text-sm sm:grid-cols-3">
              {[
                { label: "New Arrivals", value: "120+" },
                { label: "Exclusive Brands", value: "45" },
                { label: "Members", value: "80K" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col rounded-2xl border border-white/20 bg-white/10 p-4">
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                  <span className="text-xs uppercase tracking-[0.35em] text-light/60">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-sm rounded-[28px] border border-white/30 bg-white/10 p-6 text-center backdrop-blur-sm">
              <div className="mb-6 aspect-[3/4] w-full overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-b from-white/30 via-light/30 to-secondary/40 shadow-lg">
                <div className="flex h-full flex-col items-center justify-center gap-3 text-dark/80">
                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase text-dark">
                    Capsule Drop
                  </span>
                  <p className="px-6 text-sm font-semibold text-dark/80">
                    Sleek layers, luminous textiles, and adaptive fits for day-to-night styling.
                  </p>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white">Elevated Night Market Capsule</h3>
              <p className="mt-2 text-sm text-light/80">
                Crafted with eco-stretch fabrics and reflective accents. Limited pieces available now.
              </p>
              <Link
                to="/shop"
                className="mt-4 inline-flex items-center justify-center rounded-full border border-white/50 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Browse Capsule →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
