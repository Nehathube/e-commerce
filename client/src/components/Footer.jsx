import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold uppercase tracking-[0.3em]">Newsletter</h3>
            <p className="mt-4 text-sm text-light/70">
              Join the Bstore circle for new arrivals, style stories, and exclusive member benefits delivered weekly.
            </p>
            <form className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-light/20 bg-white px-5 py-3 text-sm text-dark placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div>
            <h4 className="text-lg font-semibold uppercase tracking-[0.35em]">Store Info</h4>
            <ul className="mt-4 space-y-2 text-sm text-light/75">
              <li>128 Harbor Street, Melbourne VIC 3000</li>
              <li>Mon - Sat: 10:00 - 18:00</li>
              <li>
                <a href="tel:+1234567890" className="font-semibold text-white hover:text-accent">
                  +1 (234) 567-890
                </a>
              </li>
              <li>
                <a href="mailto:hello@bstore.com" className="hover:text-accent">
                  hello@bstore.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold uppercase tracking-[0.35em]">Categories</h4>
            <ul className="mt-4 space-y-2 text-sm text-light/75">
              {[
                "Women",
                "Men",
                "Clothing",
                "Tops",
                "T-Shirts",
                "Accessories",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-accent">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold uppercase tracking-[0.35em]">Information</h4>
            <ul className="mt-4 space-y-2 text-sm text-light/75">
              {[
                "About Us",
                "Shipping & Delivery",
                "Returns & Exchanges",
                "Privacy Policy",
                "FAQs",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-accent">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold uppercase tracking-[0.35em]">My Account</h4>
            <ul className="mt-4 space-y-2 text-sm text-light/75">
              {[
                "Dashboard",
                "Orders",
                "Wishlist",
                "Saved Addresses",
                "Account Details",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-accent">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-4 rounded-3xl border border-light/10 bg-white/5 p-6 text-center text-sm text-light/80 sm:grid-cols-3">
          {["Free Shipping", "24/7 Support", "30-Day Returns"].map((service) => (
            <div key={service} className="flex flex-col items-center gap-1">
              <span className="text-base font-semibold text-white">{service}</span>
              <span className="text-xs text-light/60">
                {service === "Free Shipping"
                  ? "Complimentary delivery on orders over $150"
                  : service === "24/7 Support"
                  ? "Connect with our stylists any time"
                  : "Shop confidently with flexible returns"}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-light/10 pt-6 text-xs text-light/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Bstore. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-accent">
              Terms
            </a>
            <a href="#" className="hover:text-accent">
              Privacy
            </a>
            <a href="#" className="hover:text-accent">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
