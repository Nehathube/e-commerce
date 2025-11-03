import React from "react";

const getStars = (rating = 0) =>
  Array.from({ length: 5 }, (_, index) => index + 1 <= Math.round(rating));

const ProductCard = ({ name, price, originalPrice, rating, isNew, isSale, image }) => {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-dark/10 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg">
      <div className="relative mb-3 overflow-hidden rounded-2xl bg-light">
        <div className="aspect-[3/4] w-full bg-gradient-to-b from-secondary/10 via-light to-primary/10">
          {image && <img src={image} alt={name} className="h-full w-full object-cover" />}
        </div>
        <div className="absolute inset-0 flex items-end justify-between p-4">
          <div className="flex flex-col gap-2">
            {isNew ? (
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                New
              </span>
            ) : null}
            {isSale ? (
              <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                Sale
              </span>
            ) : null}
          </div>
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-dark shadow-sm">
            Bstore
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-dark">{name}</h3>
        <div className="flex items-center gap-1 text-accent">
          {getStars(rating).map((filled, index) => (
            <svg
              key={index}
              viewBox="0 0 24 24"
              className={`h-4 w-4 ${filled ? "text-accent" : "text-dark/20"}`}
              fill="currentColor"
            >
              <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-primary">${price.toFixed(2)}</span>
          {originalPrice ? (
            <span className="text-sm font-medium text-dark/40 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          ) : null}
        </div>
      </div>
      <button className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary">
        Shop Now
      </button>
    </div>
  );
};

export default ProductCard;
