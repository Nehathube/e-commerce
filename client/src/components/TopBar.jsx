import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/women", label: "Women" },
  { to: "/men", label: "Men" },
  { to: "/clothing", label: "Clothing" },
  { to: "/tops", label: "Tops" },
  { to: "/t-shirts", label: "T-Shirts" },
  { to: "/about-us", label: "About Us" },
];

const linkClasses = ({ isActive }) =>
  `inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
    isActive
      ? "bg-primary text-white shadow-md shadow-primary/30"
      : "text-dark/70 hover:bg-primary/10 hover:text-primary"
  }`;

export default function TopBar() {
  const { token } = useContext(AuthContext);

  return (
    <header className="sticky top-0 z-50 border-b border-dark/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-2 text-xs text-dark/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <select className="rounded-full border border-dark/15 bg-light px-3 py-1 font-semibold text-dark shadow-sm focus:outline-none">
            <option>EN / USD</option>
            <option>FR / EUR</option>
            <option>ES / USD</option>
          </select>
          <span className="font-medium">Welcome to Bstore — crafted looks for every story.</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href="tel:+123456789" className="font-semibold text-primary hover:text-secondary">
            +1 (234) 567-890
          </a>
          <span className="hidden sm:inline">•</span>
          <a href="mailto:hello@bstore.com" className="hover:text-secondary">
            hello@bstore.com
          </a>
        </div>
      </div>
      <div className="border-t border-dark/10">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <nav className="flex flex-1 items-center justify-center gap-1 overflow-x-auto rounded-full bg-light px-2 py-2 lg:bg-transparent lg:px-0">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClasses}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {token ? (
              <NavLink
                to="/logout"
                className="rounded-full border border-secondary px-4 py-2 text-sm font-semibold text-secondary transition hover:bg-secondary hover:text-white"
              >
                Logout
              </NavLink>
            ) : (
              <NavLink
                to="/signup"
                className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                Sign Up
              </NavLink>
            )}
            <NavLink
              to="/shop"
              className="hidden rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white lg:inline-flex"
            >
              Shop Now
            </NavLink>
            <NavLink
              to="/shop"
              className="inline-flex items-center rounded-full border border-dark/15 px-3 py-2 text-sm font-semibold text-dark shadow-sm transition hover:border-primary hover:text-primary lg:hidden"
            >
              Menu
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
}
