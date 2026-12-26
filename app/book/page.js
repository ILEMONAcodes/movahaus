"use client";

import { useState } from "react";
import { studio, schedule } from "../../lib/data";

const classOptions = [
  "Discova Mova · 3 trials",
  "Mova Burn",
  "Hot Haus",
  "Flow Haus",
  "Mama Mova",
  "Private session",
];

export default function BookPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    className: classOptions[0],
    day: "Saturday",
    time: "10:30 AM",
    notes: "",
  });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const timesForDay = schedule.find((s) => s.day === form.day)?.times || [];

  function handleSubmit(e) {
    e.preventDefault();
    const lines = [
      `Hello Mova Haus! I'd like to book a class.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Class: ${form.className}`,
      `Preferred: ${form.day} at ${form.time}`,
    ];
    if (form.notes.trim()) lines.push(`Notes: ${form.notes.trim()}`);
    const url = `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank");
  }

  return (
    <>
      <header className="page-hero" style={{ paddingBottom: 56 }}>
        <div className="wrap">
          <h1>See you at<br />the Haus</h1>
          <p className="lede">Tell us what you would like to try and we will confirm your spot. Prefer chat? Message us on WhatsApp.</p>
        </div>
      </header>

      <section style={{ paddingTop: 8 }}>
        <div className="wrap book-grid">
          <form className="form-card" onSubmit={handleSubmit}>
            <h3>Request your spot</h3>
            <p>We reply on WhatsApp to confirm your class and payment.</p>
            <div className="two">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" className="input" placeholder="Your full name" required value={form.name} onChange={set("name")} />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone / WhatsApp</label>
                <input id="phone" className="input" placeholder="0803 000 0000" required value={form.phone} onChange={set("phone")} />
              </div>
            </div>
            <div className="field">
              <label>Choose your class</label>
              <div className="pills">
                {classOptions.map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={`chip${form.className === option ? " on" : ""}`}
                    onClick={() => setForm({ ...form, className: option })}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="two">
              <div className="field">
                <label htmlFor="day">Preferred day</label>
                <select
                  id="day"
                  className="input"
                  value={form.day}
                  onChange={(e) => {
                    const day = e.target.value;
                    const firstTime = schedule.find((s) => s.day === day)?.times[0] || "";
                    setForm({ ...form, day, time: firstTime });
                  }}
                >
                  {schedule.map((s) => <option key={s.day}>{s.day}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="time">Preferred time</label>
                <select id="time" className="input" value={form.time} onChange={set("time")}>
                  {timesForDay.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="notes">Anything we should know?</label>
              <textarea id="notes" className="input" placeholder="First time doing Pilates…" value={form.notes} onChange={set("notes")} />
            </div>
            <button type="submit" className="btn" style={{ width: "100%", padding: 19 }}>
              Send booking request →
            </button>
            <p className="form-note">
              Or message us directly on <b>WhatsApp · {studio.phoneDisplay}</b>
            </p>
          </form>

          <div>
            <div className="summary">
              <img src="/images/mh-monogram-cream.png" alt="" />
              <h3>Discova Mova</h3>
              <p>Three trial classes to explore reformer, mat and yoga — and meet the Mova Haus community.</p>
              <div className="line"><span>3 trial classes</span><b>₦50,000</b></div>
              <div className="line"><span>Location</span><b>Wabp Plaza, Jahi</b></div>
              <div className="line" style={{ border: "none" }}><span>Days</span><b>Mon – Sat</b></div>
              <a className="btn caramel" href={`https://wa.me/${studio.whatsapp}`} target="_blank" rel="noreferrer">
                Book on WhatsApp →
              </a>
            </div>
            <div className="contact-list">
              <div><span className="ic">📍</span><div><b>Find us</b>{studio.address}</div></div>
              <div><span className="ic">📞</span><div><b>Call / WhatsApp</b>{studio.phoneDisplay}</div></div>
              <div><span className="ic">◷</span><div><b>Class days</b>Monday – Saturday · see weekly schedule</div></div>
              <div>
                <span className="ic">◎</span>
                <div>
                  <b>Instagram</b>
                  <a href={studio.instagramUrl} target="_blank" rel="noreferrer">{studio.instagram}</a> — events, community &amp; prices
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
