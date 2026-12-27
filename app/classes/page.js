import Link from "next/link";
import Wave from "../../components/Wave";
import Schedule from "../../components/Schedule";
import Cta from "../../components/Cta";
import { classes } from "../../lib/data";

export const metadata = {
  title: "Classes & Schedule | Mova Haus Pilates Abuja",
  description: "Reformer, mat, yoga and classes for mothers in Jahi, Abuja. See class prices and the weekly schedule, Monday to Saturday.",
};

export default function ClassesPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <h1>Every body.<br />Every level.</h1>
          <p className="lede">Reformer, mat, yoga and classes for mothers — plus Zumba and salsa in the mix. Pick your flow and book in under a minute.</p>
        </div>
      </header>

      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          {classes.map((c) => (
            <article className="class-row" key={c.slug}>
              <img className="row-img" src={c.image} alt={c.alt} />
              <div>
                <h3>{c.name}</h3>
                <p>{c.long}</p>
                <div className="row-tags">
                  {c.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
              </div>
              <div className="row-price">
                <div className="amount">{c.price}</div>
                <span>per class</span>
                <Link href="/book" className="btn">Book {c.name}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Wave fill="#472213" />
      <Schedule
        title="Pick your time"
        intro="Classes run Monday to Saturday. Times marked in caramel fill fastest — book early."
      />

      <section>
        <div className="wrap">
          <div className="sec-head"><h2>Three easy steps</h2></div>
          <div className="steps">
            <div className="step"><div className="num">1</div><h3>Choose your class</h3><p>Pick a class and time from the weekly schedule — or start with the Discova Mova trial pack.</p></div>
            <div className="step"><div className="num">2</div><h3>Book on WhatsApp</h3><p>Send your booking request and we confirm your spot and payment on WhatsApp.</p></div>
            <div className="step"><div className="num">3</div><h3>Show up &amp; move</h3><p>Arrive a few minutes early in activewear and grip socks. We handle everything else.</p></div>
          </div>
        </div>
      </section>

      <Cta
        title={<>Not sure where<br />to start?</>}
        text="Discova Mova gives you three trial classes for ₦50,000 — try them all and find your flow."
        button="Start with Discova →"
      />
    </>
  );
}
