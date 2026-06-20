import { useRef, useState, type MouseEvent, type FormEvent } from "react";
import { newsletter } from "@/data/content";

// Free form handling via Web3Forms (https://web3forms.com — free tier, no backend).
// 1. Get a free access key at https://web3forms.com (takes ~30 seconds, just an email).
// 2. Add it to your environment as VITE_WEB3FORMS_KEY (locally in .env, and in Vercel).
// If no key is configured, the form gracefully falls back to opening the visitor's
// email app (mailto) so the site keeps working everywhere.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const FALLBACK_EMAIL = "hello@brewandbloom.co";

type Status = "idle" | "submitting" | "success" | "error";

export default function NewsletterCTA() {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const onLeave = () => {
    if (btnRef.current) btnRef.current.style.transform = "translate(0,0)";
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    // Fallback: no form service configured -> open the visitor's email client.
    if (!WEB3FORMS_KEY) {
      window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(
        "Newsletter signup",
      )}&body=${encodeURIComponent(`Please add me to the list: ${email}`)}`;
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "New newsletter signup — Brew & Bloom",
          from_name: "Brew & Bloom website",
          email,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="newsletter" className="bg-espresso text-cream py-24 md:py-40 grain relative overflow-hidden">
      <div className="relative z-10 max-w-[1100px] mx-auto px-5 md:px-10 text-center">
        <span className="font-mono-label text-cream/60">{newsletter.label}</span>
        <h2 className="font-display text-[12vw] sm:text-6xl md:text-7xl mt-4 leading-[0.95]">
          {newsletter.titleLine1}
          <br />
          <span className="italic text-caramel">{newsletter.titleLine2}</span>
        </h2>

        {status === "success" ? (
          <p className="mt-12 font-display italic text-2xl">{newsletter.successMessage}</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 md:mt-12 max-w-xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-2 sm:border-b sm:border-cream/30 sm:pb-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder={newsletter.placeholder}
              className="flex-1 bg-transparent outline-none placeholder:text-cream/40 text-lg py-3 border-b border-cream/30 sm:border-0 text-center sm:text-left"
              aria-label="Email"
            />
            <div
              className="relative p-0 sm:p-4 sm:-m-4 flex justify-center"
              onMouseMove={onMove}
              onMouseLeave={onLeave}
            >
              <button
                ref={btnRef}
                type="submit"
                disabled={status === "submitting"}
                className="pill bg-cream text-espresso border-cream hover:bg-caramel hover:border-caramel transition-transform duration-200 disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : newsletter.buttonLabel}{" "}
                <span className="arrow">→</span>
              </button>
            </div>
          </form>
        )}

        {status === "error" && (
          <p className="mt-6 text-sm text-caramel" role="alert">
            {newsletter.errorMessage}
          </p>
        )}
      </div>
    </section>
  );
}
