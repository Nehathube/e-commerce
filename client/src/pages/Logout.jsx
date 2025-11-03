import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const followUp = [
  {
    title: "Explore latest drops",
    description: "Browse new capsules curated with regenerative fabrics and considered silhouettes.",
    action: "Go to shop",
    href: "/shop",
  },
  {
    title: "Join styling sessions",
    description: "Reserve a one-on-one virtual fitting with our in-house stylists and atelier partners.",
    action: "Book now",
    href: "/about-us",
  },
];

export default function Logout() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    const timer = setTimeout(() => {
      navigate("/login", { replace: true });
    }, 3000);
    return () => clearTimeout(timer);
  }, [logout, navigate]);

  return (
    <section className="space-y-10 py-10">
      <div className="rounded-[36px] border border-dark/10 bg-gradient-to-r from-dark via-secondary to-primary p-12 text-light shadow-xl sm:p-16">
        <div className="space-y-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.45em]">
            Signed out
          </span>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">See you again soon, icon</h1>
          <p className="mx-auto max-w-2xl text-sm text-light/80 sm:text-base">
            You successfully logged out of Bstore. When you are ready to continue curating your wardrobe, sign back in and pick up right where you left off.
          </p>
          <p className="text-sm text-light/60">Redirecting to login in 3 seconds...</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate("/login", { replace: true })}
              className="inline-flex items-center justify-center rounded-2xl bg-light px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-dark transition hover:-translate-y-[2px] hover:shadow-lg hover:shadow-dark/20"
            >
              Sign back in
            </button>
            <button
              onClick={() => navigate("/", { replace: true })}
              className="inline-flex items-center justify-center rounded-2xl border border-white/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-light transition hover:bg-white/20"
            >
              Return home
            </button>
          </div>
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-[32px] border border-dark/10 bg-white p-10 shadow-lg shadow-dark/5">
          <h2 className="text-2xl font-semibold text-dark">What&apos;s next</h2>
          <p className="mt-3 text-sm text-dark/70">
            Keep discovering mindful fashion, personalized experiences, and limited capsules designed for the modern wardrobe.
          </p>
        </div>
        <div className="lg:col-span-2">
          <div className="grid gap-6 sm:grid-cols-2">
            {followUp.map((item) => (
              <button
                key={item.title}
                onClick={() => navigate(item.href)}
                className="rounded-[28px] border border-dark/10 bg-light p-8 text-left shadow-sm transition hover:-translate-y-[3px] hover:shadow-lg"
              >
                <h3 className="text-lg font-semibold text-dark">{item.title}</h3>
                <p className="mt-3 text-sm text-dark/70">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.4em] text-primary">
                  {item.action}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
