import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Eyebrow, MaskLines } from "../components/site/Motion";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const field = "w-full border-b border-[#111110]/25 bg-transparent py-3 focus:border-[#111110] focus:outline-none transition-colors";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Thank you — we'll be in touch shortly.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please check your details.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1600px] px-5 pb-28 pt-[130px] sm:px-10" data-testid="contact-page">
      <Eyebrow className="text-[#5C5852]">Contact</Eyebrow>
      <h1 className="mt-4 font-display text-6xl font-light leading-[0.88] sm:text-8xl"><MaskLines lines={["Write to", <em key="u">the House.</em>]} /></h1>
      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <form onSubmit={submit} className="space-y-8 lg:col-span-7" data-testid="contact-form">
          <input required placeholder="Name" value={form.name} onChange={set("name")} className={field} data-testid="contact-name-input" />
          <input required type="email" placeholder="Email" value={form.email} onChange={set("email")} className={field} data-testid="contact-email-input" />
          <textarea required rows={5} placeholder="Your message" value={form.message} onChange={set("message")} className={`${field} resize-none`} data-testid="contact-message-input" />
          <button disabled={busy} className="btn-primary" data-testid="contact-submit">{busy ? "Sending…" : "Send message"}</button>
        </form>
        <div className="space-y-8 lg:col-span-4 lg:col-start-9">
          <div><p className="font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#5C5852]">Based in</p><p className="mt-2 font-display text-3xl">Sydney, Australia</p></div>
          <div><p className="font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#5C5852]">Delivery</p><p className="mt-2 text-[#5C5852]">Sydney, AUS only — complimentary over A$200.</p></div>
          <div><p className="font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#5C5852]">Email</p><p className="mt-2 text-[#5C5852]">[your email address]</p></div>
          <div><p className="font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#5C5852]">Instagram</p><p className="mt-2 text-[#5C5852]">[@your_handle]</p></div>
        </div>
      </div>
    </main>
  );
}
