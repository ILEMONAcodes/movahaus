import Link from "next/link";
import Wave from "../../components/Wave";
import Cta from "../../components/Cta";
import { memberships, classes, privateSessions, pricingFaqs } from "../../lib/data";

export const metadata = {
  title: "Pricing & Memberships | Mova Haus Pilates Abuja",
  description: "Discova Mova trial pack, Mova Five, Mova Ten and unlimited Haus Members. Single classes and private sessions in Jahi, Abuja.",
};

export default function PricingPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <h1>Invest in<br />your movement</h1>
          <p className="lede">One class, a pack, or unlimited. Every membership is valid for one month — no joining fee, no lock-in.</p>
        </div>
      </header>

      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="price-grid">
            {memberships.map((m) => (
              <article className={`price-card${m.featured ? " featured" : ""}`} key={m.name}>
                <small>{m.label}</small>
                <h3>{m.name}</h3>
                <div className="amount">{m.amount}</div>
                <div className="per">{m.per}</div>
                <ul>{m.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link href="/book" className={`btn ${m.featured ? "caramel" : "ghost"}`}>{m.cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Wave fill="#FBF8F2" />
      <section className="classes">
        <div className="wrap">
          <div className="sec-head">
            <h2>Single classes<br />&amp; private</h2>
            <p className="lede">Drop in for one class, or go one-on-one with a coach for training built entirely around your goals.</p>
          </div>
          <table>
            <thead>
              <tr><th>Class</th><th>Style</th><th>Price</th><th></th></tr>
            </thead>
            <tbody>
              {classes.map((c) => (
                <tr key={c.slug}>
                  <td><b>{c.name}</b></td>
                  <td>{c.style}</td>
                  <td><span className="amount">{c.price}</span></td>
                  <td><Link href="/book" className="btn ghost">Book</Link></td>
                </tr>
              ))}
              {privateSessions.map((p) => (
                <tr key={p.name}>
                  <td><b>{p.name}</b></td>
                  <td>{p.style}</td>
                  <td><span className="amount">{p.price}</span></td>
                  <td><Link href="/book" className="btn ghost">Book</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div className="wrap faq-grid">
          <div><h2>Pricing<br />questions</h2></div>
          <div>
            {pricingFaqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}<span className="plus">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta
        title={<>Start with<br />three classes</>}
        text="Discova Mova — three trial classes for ₦50,000. The easiest way to find your flow."
        button="Get Discova Mova →"
      />
    </>
  );
}
