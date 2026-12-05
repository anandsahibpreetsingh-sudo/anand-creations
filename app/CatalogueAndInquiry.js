"use client";

import { useMemo, useState } from "react";
import { LOOKS, PRODUCTS } from "./catalogue";
import site from "./site.config";

export default function CatalogueAndInquiry({ waLink }) {
  const [filter, setFilter] = useState("all");
  const [picked, setPicked] = useState([]);
  const [form, setForm] = useState({
    name: "", company: "", country: "", email: "", type: "Importer / wholesaler", quantity: "", message: "",
  });

  const shown = useMemo(
    () => (filter === "all"
        ? PRODUCTS
        : filter === "greek"
        ? PRODUCTS.filter((p) => p.look === "greek")
        : filter === "cushions"
        ? PRODUCTS.filter((p) => p.type === "Cushion cover")
        : PRODUCTS.filter((p) => p.look === filter && p.type !== "Cushion cover")),
    [filter]
  );

  const toggle = (code) =>
    setPicked((cur) => (cur.includes(code) ? cur.filter((c) => c !== code) : [...cur, code]));

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Country: ${form.country}`,
      `Email: ${form.email}`,
      `Business type: ${form.type}`,
      `Estimated quantity: ${form.quantity || "-"}`,
      `Designs of interest: ${picked.length ? picked.join(", ") : "-"}`,
      "",
      form.message,
    ];
    const subject = `Trade inquiry from ${form.company || form.name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <>
      <section id="catalogue" className="section catalogue">
        <div className="wrap">
          <div className="cat-head">
            <div>
              <p className="eyebrow">Catalogue</p>
              <h2>Select designs for your quote.</h2>
              <p className="muted">
                Browse by look and tap <b>Add to quote</b> on any design. Every design can be made in your sizes and colours, as a rug, runner or cushion cover.
                Prices are quoted per order.
              </p>
            </div>
            <div className="tabs" role="tablist">
              {LOOKS.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={filter === c.id}
                  className={filter === c.id ? "tab on" : "tab"}
                  onClick={() => setFilter(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid">
            {shown.map((p) => {
              const on = picked.includes(p.code);
              return (
                <article key={p.code} className={on ? "card on" : "card"}>
                  <div className="card-img"><img src={p.image} alt={p.name} loading="lazy" /></div>
                  <div className="card-body">
                    <span className="code">{p.code} · {p.type}</span>
                    <h3>{p.name}</h3>
                    <p>{p.material}</p>
                    <p className="muted">{p.sizes}</p>
                    <button className={on ? "pick on" : "pick"} onClick={() => toggle(p.code)}>
                      {on ? "✓ Added to quote" : "+ Add to quote"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {picked.length > 0 && (
        <a href="#inquire" className="tray">
          {picked.length} design{picked.length > 1 ? "s" : ""} selected · Request quote →
        </a>
      )}

      <section id="inquire" className="section inquire">
        <div className="wrap inquire-grid">
          <div>
            <p className="eyebrow">Request a quote</p>
            <h2>Tell us what you need.</h2>
            <p>
              Share your designs, sizes and quantities and we&rsquo;ll reply with pricing,
              lead times and sampling options.
            </p>
            <p>
              Prefer to talk? <a href={waLink} className="link">Message us on WhatsApp</a> or
              write to <a href={`mailto:${site.email}`} className="link">{site.email}</a>.
            </p>
            {picked.length > 0 && (
              <div className="picked">
                <span className="muted">Designs in your quote</span>
                <div className="chips">
                  {picked.map((c) => (
                    <button key={c} className="chip" onClick={() => toggle(c)} aria-label={`Remove ${c}`}>
                      {c} ×
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form className="form" onSubmit={submit}>
            <label>Your name<input required value={form.name} onChange={set("name")} /></label>
            <label>Company<input required value={form.company} onChange={set("company")} /></label>
            <label>Country<input required value={form.country} onChange={set("country")} /></label>
            <label>Email<input type="email" required value={form.email} onChange={set("email")} /></label>
            <label>
              You are
              <select value={form.type} onChange={set("type")}>
                <option>Importer / wholesaler</option>
                <option>Retailer / store</option>
                <option>Brand (private label)</option>
                <option>Interior designer / hospitality</option>
                <option>Other</option>
              </select>
            </label>
            <label>Estimated quantity<input placeholder="e.g. 200 rugs, 500 cushion covers" value={form.quantity} onChange={set("quantity")} /></label>
            <label className="full">Message<textarea rows={4} placeholder="Sizes, colours, target price, delivery date…" value={form.message} onChange={set("message")} /></label>
            <button type="submit" className="btn btn-dark full">Send inquiry</button>
          </form>
        </div>
      </section>
    </>
  );
}
