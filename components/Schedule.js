import Link from "next/link";
import { schedule, studio } from "../lib/data";

export default function Schedule({ title, intro }) {
  return (
    <section className="schedule" id="schedule">
      <div className="wrap">
        <div className="sec-head">
          <h2>{title}</h2>
          <div>
            <p className="lede" style={{ marginBottom: 24 }}>{intro}</p>
            <a className="btn caramel" href={`https://wa.me/${studio.whatsapp}`} target="_blank" rel="noreferrer">
              Book on WhatsApp →
            </a>
          </div>
        </div>
        <div className="sched-table">
          {schedule.map((row) => (
            <div className="sched-row" key={row.day}>
              <div className="day">{row.day}</div>
              <div className="times">
                {row.times.map((t) => (
                  <span key={t} className={`time${row.hot?.includes(t) ? " hot" : ""}`}>{t}</span>
                ))}
              </div>
              <Link className="book" href="/book">Book →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
