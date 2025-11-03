import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const socials = [
  { label: "Continue with Google", provider: "google" },
  { label: "Continue with Apple", provider: "apple" },
];

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await register(name, email, password);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="grid gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-8 rounded-[32px] border border-dark/10 bg-white p-10 shadow-lg shadow-dark/5">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-secondary">
            Join us
          </span>
          <h1 className="text-3xl font-bold text-dark sm:text-4xl">Create your account</h1>
          <p className="text-sm text-dark/70">
            Join Bstore to access exclusive content, member benefits, and personalized styling experiences.
          </p>
        </div>

        {error && <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-semibold text-dark">
              Full name
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-dark/10 bg-light px-4 py-3 text-sm text-dark outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-dark">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-dark/10 bg-light px-4 py-3 text-sm text-dark outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-semibold text-dark">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-dark/10 bg-light px-4 py-3 text-sm text-dark outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-2xl bg-gradient-to-r from-dark via-secondary to-primary px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-light transition hover:shadow-lg hover:shadow-secondary/30 disabled:opacity-50"
          >
            {isLoading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-dark/40">
            <span className="h-px flex-1 bg-dark/10" />
            or
            <span className="h-px flex-1 bg-dark/10" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {socials.map((option) => (
              <button
                key={option.provider}
                type="button"
                className="flex items-center justify-center gap-3 rounded-2xl border border-dark/10 bg-light px-4 py-3 text-sm font-semibold text-dark transition hover:-translate-y-[2px] hover:border-primary hover:text-primary"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-dark/60">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary transition hover:text-secondary">
            Sign in
          </Link>
        </p>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-[32px] border border-dark/10 bg-gradient-to-br from-light via-white to-secondary/10 p-10 shadow-inner">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-dark">Membership perks</h2>
          <ul className="space-y-3 text-sm text-dark/70">
            <li>Priority access to limited capsule drops</li>
            <li>Styling appointments with in-house experts</li>
            <li>Personalized lookbooks every new season</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-secondary/20 bg-secondary/10 p-6 text-sm text-dark">
          Earn rewards on every checkout and redeem them for atelier exclusives curated for the Bstore collective.
        </div>
      </div>
    </section>
  );
}
