import Link from "next/link";
import Wave from "../components/Wave";
import Schedule from "../components/Schedule";
import Cta from "../components/Cta";
import { classes, benefits, faqs } from "../lib/data";

const marqueeItems = ["Reformer", "Mat Pilates", "Yoga", "Zumba", "Salsa", "Matcha Café"];

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              Move.
              <br />
              <span className="outline">Stretch.</span>
              <br />
              Feel <span className="car">better.</span>
            </h1>
            <p className="lede">Reformer, mat and yoga in Jahi, Abuja — with a matcha café to slow down in.</p>
            <div className="hero-ctas">
              <Link href="/book" className="btn">Book a class →</Link>
              <Link href="/classes" className="btn ghost">See classes</Link>
            </div>
          </div>
          <div className="hero-img">
            <div className="hero-ring" aria-hidden="true" />
            <img className="hero-circle" src="/images/cafe-drinks-group.jpg" alt="Mova Haus clients holding their café drinks in the studio" />
            <img className="hero-mini" src="/images/hero-reformer.jpg" alt="Man lunging on a reformer at Mova Haus" />
            <span className="hero-chip chip-a">Reformer · Mat · Yoga</span>
            <span className="hero-chip chip-b">Jahi, Abuja</span>
            <div className="badge">
              <img src="/images/mh-monogram-cream.png" alt="" />
              <span>Movement<br />&amp; stillness</span>
            </div>
          </div>
        </div>
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i}>{item}<i>✦</i></span>
          ))}
        </div>
      </div>

      <section id="about">
        <div className="wrap about-grid">
          <div className="about-imgs">
            <img className="blob" src="/images/hero-reformer.jpg" alt="Inside the Mova Haus reformer studio" />
            <img className="about-circle" src="/images/reception-clean.jpg" alt="Clients at the Mova Haus reception" />
          </div>
          <div className="about-copy">
            <h2>More than<br />a studio</h2>
            <p className="lede">Mova Haus is a modern Pilates studio dedicated to intentional movement, strength and wellbeing.</p>
            <p className="lede">Train in our light-filled reformer and mat rooms, then slow down in the café with matcha, bubble tea and fruit teas. Where the body heals the soul.</p>
            <div className="ticks">
              <div><span className="tick">✓</span>Reformer &amp; mat rooms</div>
              <div><span className="tick">✓</span>Beginners welcome</div>
              <div><span className="tick">✓</span>Men &amp; mothers too</div>
              <div><span className="tick">✓</span>Matcha café on site</div>
            </div>
            <Link href="/classes" className="btn ghost">Our classes →</Link>
          </div>
        </div>
      </section>

      <Wave fill="#FBF8F2" />
      <section className="classes">
        <div className="wrap">
          <div className="sec-head">
            <h2>Find your flow</h2>
            <p className="lede">Four signature classes, one goal — a stronger, calmer you. Every class is coach-led and open to all levels.</p>
          </div>
          <div className="class-grid">
            {classes.map((c) => (
              <article className="class-card" key={c.slug}>
                <div className="imgwrap"><img src={c.image} alt={c.alt} /></div>
                <div className="class-body">
                  <h3>{c.name}</h3>
                  <p>{c.short}</p>
                  <div className="class-meta">
                    <b>{c.price} <span>/ class</span></b>
                    <div className="dots" aria-label={`Intensity ${c.intensity} of 4`}>
                      {[1, 2, 3, 4].map((n) => (
                        <i key={n} className={n <= c.intensity ? "on" : ""} />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <h2>Strong in<br />every way</h2>
            <p className="lede">Small, controlled movements. Big, lasting change — in how you move, stand and feel every day.</p>
          </div>
          <div className="benefit-grid">
            {benefits.map((b, i) => (
              <div className="benefit" key={b.title}>
                <div className="num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Wave fill="#472213" />
      <Schedule
        title={<>This week<br />at the Haus</>}
        intro="Morning, midday and evening classes, Monday to Saturday. Book on the website, by DM or WhatsApp."
      />

      <section>
        <div className="wrap">
          <div className="sec-head">
            <h2>Simple pricing</h2>
            <p className="lede">Start with three trial classes, then choose a pack that fits your rhythm. All packs valid for one month.</p>
          </div>
          <div className="price-grid">
            <article className="price-card">
              <small>Start here</small>
              <h3>Discova Mova</h3>
              <div className="amount">₦50,000</div>
              <div className="per">3 trial classes</div>
              <ul><li>Try reformer, mat &amp; yoga</li><li>Meet the coaches</li><li>No commitment</li></ul>
              <Link href="/book" className="btn ghost">Start with Discova</Link>
            </article>
            <article className="price-card featured">
              <small>Most popular</small>
              <h3>Mova Ten</h3>
              <div className="amount">₦133k+</div>
              <div className="per">10 classes · valid 1 month</div>
              <ul><li>From ₦133,000 by discipline</li><li>Priority booking</li><li>Community events</li></ul>
              <Link href="/pricing" className="btn caramel">Choose Mova Ten</Link>
            </article>
            <article className="price-card">
              <small>All in</small>
              <h3>Haus Members</h3>
              <div className="amount">₦300,000</div>
              <div className="per">Unlimited · 1 month</div>
              <ul><li>Every class, every day</li><li>Community events included</li><li>Café perks</li></ul>
              <Link href="/pricing" className="btn ghost">Become a member</Link>
            </article>
          </div>
        </div>
      </section>

      <Wave fill="#E8DCCB" />
      <section className="cafe" id="cafe">
        <div className="wrap cafe-grid">
          <div className="cafe-visual">
            <img className="cafe-main" src="/images/cafe-cup-fruit-tea.jpg" alt="Mova Haus fruit tea cup with mh sticker" />
            <img className="cafe-overlap" src="/images/cafe-cup-matcha.jpg" alt="Mova Haus matcha latte cup with mh sticker" />
            <div className="cafe-badge"><img src="/images/mh-monogram-brown.png" alt="" /></div>
            <div className="cafe-drinks">
              <span>Matcha latte</span><span>Bubble tea</span><span>Fruit teas</span>
            </div>
          </div>
          <div>
            <h2>Stay for<br />the matcha</h2>
            <p className="lede">Movement, then stillness. Our café serves matcha drinks, bubble tea and fruit teas — the perfect end to class, or a reason to come by on its own.</p>
            <div className="menu-chips">
              <span className="chip">Iced matcha latte</span>
              <span className="chip">Bubble tea</span>
              <span className="chip">Fruit teas</span>
              <span className="chip">Coffee</span>
            </div>
            <Link href="/book" className="btn">Visit the café →</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <h2>Life at<br />the Haus</h2>
            <p className="lede">Real sessions, real people — from reformer mornings to community events.</p>
          </div>
          <div className="community-grid">
            <figure className="life-oval"><img src="/images/reformer-class.jpg" alt="Group mat class at Mova Haus" /></figure>
            <figure className="life-circle"><img src="/images/reformer-room.jpg" alt="Reformer training at Mova Haus" /></figure>
            <figure className="life-squircle"><img src="/images/event-group.jpg" alt="Mova Haus community event" /></figure>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap faq-grid">
          <div>
            <h2>Before your<br />first class</h2>
            <p className="lede">New to Pilates? Perfect. Here is everything first-timers ask us.</p>
          </div>
          <div>
            {faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}<span className="plus">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta
        title={<>Your first class<br />is waiting</>}
        text="Three trial classes for ₦50,000. Come as you are — leave stronger, calmer and already planning the next one."
        button="Book Discova Mova →"
      />
    </>
  );
}
