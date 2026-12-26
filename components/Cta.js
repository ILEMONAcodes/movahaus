import Link from "next/link";

export default function Cta({ title, text, button }) {
  return (
    <div className="cta">
      <div className="cta-inner">
        <img className="mark" src="/images/mh-monogram-cream.png" alt="" />
        <h2>{title}</h2>
        <p>{text}</p>
        <Link href="/book" className="btn caramel">{button}</Link>
      </div>
    </div>
  );
}
