import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { CONTACT_CONFIG, PROFILE } from "../data/profile";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    if (formData.get("botcheck")) return;

    const accessKey = CONTACT_CONFIG.web3formsAccessKey?.trim();
    if (!accessKey) {
      setStatus("error");
      setFeedback(
        "Contact form isn't wired up yet — add your free Web3Forms key to VITE_WEB3FORMS_KEY (or DM me on X)."
      );
      return;
    }

    setStatus("loading");
    setFeedback("Sending message...");

    try {
      const payload = {
        access_key: accessKey,
        subject: `Portfolio message from ${formData.get("name")}`,
        from_name: "Shashank Portfolio",
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setStatus("success");
        setFeedback("Thanks for reaching out — your message is on its way.");
        form.reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch {
      setStatus("error");
      setFeedback("Couldn't send right now. Please try again or reach out on X.");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p
              className="font-mono-meta text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: "var(--accent)" }}
            >
              04 / Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink)] mb-4">
              Let&apos;s talk.
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed mb-7"
              style={{ color: "var(--ink-secondary)" }}
            >
              Have an interesting problem, a project idea, or just want to say hi? Drop a note here and I&apos;ll get back to you.
            </p>

            <a
              href={PROFILE.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:text-[var(--ink)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              <span>Or DM on X ({PROFILE.handle})</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Right Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block font-mono-meta text-xs uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={status === "loading"}
                  placeholder="Your name"
                  className="w-full h-11 px-3.5 rounded-xl text-sm border outline-none transition-colors focus:border-[var(--accent)] disabled:opacity-50"
                  style={{
                    backgroundColor: "var(--bg)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--ink)",
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block font-mono-meta text-xs uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={status === "loading"}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 rounded-xl text-sm border outline-none transition-colors focus:border-[var(--accent)] disabled:opacity-50"
                  style={{
                    backgroundColor: "var(--bg)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--ink)",
                  }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block font-mono-meta text-xs uppercase tracking-wider"
                style={{ color: "var(--ink-muted)" }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={status === "loading"}
                placeholder="Write your message..."
                className="w-full px-3.5 py-3 rounded-xl text-sm border outline-none resize-y transition-colors focus:border-[var(--accent)] disabled:opacity-50"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--ink)",
                }}
              />
            </div>

            {status !== "idle" && (
              <div
                role="status"
                className="flex items-start gap-2.5 p-3.5 rounded-xl text-xs sm:text-sm border"
                style={{
                  borderColor:
                    status === "success"
                      ? "rgba(34, 197, 94, 0.35)"
                      : status === "error"
                      ? "rgba(239, 68, 68, 0.35)"
                      : "var(--border-subtle)",
                  backgroundColor:
                    status === "success"
                      ? "rgba(34, 197, 94, 0.08)"
                      : status === "error"
                      ? "rgba(239, 68, 68, 0.08)"
                      : "var(--bg-subtle)",
                  color: "var(--ink)",
                }}
              >
                {status === "loading" && <Loader2 className="w-4 h-4 animate-spin flex-shrink-0 mt-0.5" />}
                {status === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />}
                {status === "error" && <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 hover:cursor-pointer"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}