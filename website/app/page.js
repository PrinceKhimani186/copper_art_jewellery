"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Ring from "../components/Ring";

const WHATSAPP = "919924875594";
const PLANS = [
  { id: "silver", name: "Silver", reels: 15, posts: 10, price: 24000, note: "3 to 4 reels a week", line: "A quiet, steady shine." },
  { id: "gold", name: "Gold", reels: 30, posts: 15, price: 40000, note: "A fresh reel every day", line: "The one we would pick for you.", best: true },
  { id: "diamond", name: "Diamond", reels: 60, posts: 15, price: 61000, note: "Two reels every day", line: "Full bridal set." },
];
const INCLUDED = ["Shoot and edit of our reels and posts", "One look for your page and covers", "Content calendar and festival campaigns", "Highlights and stories", "Captions, hashtags and Instagram SEO", "Comment and DM replies", "Price auto-reply and enquiry sheet", "Monthly report"];
const CRAFTS = [
  ["I", "Social media", "The setting", ["One look for the page", "A weekly content mix", "Wedding and festival campaigns", "Highlights and stories"]],
  ["II", "Instagram SEO", "The sparkle", ["A caption for each piece", "Searchable name and bio", "Location tags and image descriptions", "Up to 5 relevant hashtags"]],
  ["III", "Website SEO", "The showroom window", ["Better product and category pages", "Clear silver, kundan and jadau wording", "Technical fixes", "Review of poor-quality links"]],
];
const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

function Money({ value }) {
  const ref = useRef(null);
  const last = useRef(value);
  useEffect(() => {
    const o = { v: last.current };
    const t = gsap.to(o, { v: value, duration: 0.7, onUpdate: () => ref.current && (ref.current.textContent = rupees(o.v)) });
    last.current = value;
    return () => t.kill();
  }, [value]);
  return <span ref={ref}>{rupees(value)}</span>;
}

function burst(x, y) {
  for (let i = 0; i < 28; i++) {
    const s = document.createElement("i");
    s.className = "spark";
    s.textContent = "✦";
    document.body.appendChild(s);
    gsap.fromTo(s, { x, y, scale: 0.4 }, {
      x: x + gsap.utils.random(-170, 170), y: y + gsap.utils.random(-190, 90), rotation: gsap.utils.random(-180, 180),
      scale: gsap.utils.random(0.6, 1.7), opacity: 0, duration: gsap.utils.random(0.8, 1.5), ease: "power3.out", onComplete: () => s.remove(),
    });
  }
}

const tilt = (e) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  gsap.to(e.currentTarget, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 10, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 10, transformPerspective: 800, duration: 0.3 });
};
const untilt = (e) => gsap.to(e.currentTarget, { rotationY: 0, rotationX: 0, duration: 0.5 });

function Gate({ onOpen }) {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const c = gsap.context(() => {
      gsap.from(".gateIn > *", { y: 26, opacity: 0, duration: 1, stagger: 0.22, ease: "power3.out" });
    }, ref);
    return () => c.revert();
  }, []);
  const open = (e) => {
    burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
    gsap.timeline({ onComplete: () => setGone(true) })
      .to(ref.current.querySelector(".gateIn"), { opacity: 0, scale: 0.92, duration: 0.35 })
      .to(ref.current.querySelector(".lid.l"), { xPercent: -101, duration: 1.1, ease: "power4.inOut" })
      .to(ref.current.querySelector(".lid.r"), { xPercent: 101, duration: 1.1, ease: "power4.inOut" }, "<")
      .add(() => { document.body.style.overflow = ""; onOpen(); }, "-=0.7");
  };
  if (gone) return null;
  return (
    <div className="gate" ref={ref}>
      <div className="lid l" /><div className="lid r" />
      <div className="gateIn">
        <p className="eyebrow">A small box, made for one person</p>
        <h1>Namaste,<br /><em>Dimple Soni</em></h1>
        <p>Something we crafted for Copper Art.</p>
        <button className="btn" onClick={open}>Open the box ✦</button>
      </div>
    </div>
  );
}

// Three numbers hung as pendants on one gold necklace.
function Necklace() {
  const ref = useRef(null);
  useEffect(() => {
    const c = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 75%" } });
      tl.fromTo(".chain path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" })
        .from(".pendant", { y: -60, opacity: 0, rotation: (i) => [22, -16, -22][i], duration: 1.8, stagger: 0.25, ease: "elastic.out(1,0.35)" }, "-=0.8");
      gsap.utils.toArray(".pendant").forEach((el, i) =>
        gsap.to(el.querySelector(".sway"), { rotation: 2.5, duration: 2.2 + i * 0.3, yoyo: true, repeat: -1, ease: "sine.inOut", startAt: { rotation: -2.5 } }));
    }, ref);
    return () => c.revert();
  }, []);
  const swing = (e) => {
    gsap.fromTo(e.currentTarget.querySelector(".medal"), { rotation: e.clientX % 2 ? 14 : -14 }, { rotation: 0, duration: 1.6, ease: "elastic.out(1,0.25)", transformOrigin: "50% -30px", overwrite: true });
    burst(e.clientX, e.clientY);
  };
  const items = [
    ["34000", "34,000", "", "views on a typical reel", "Emerald", "emerald"],
    ["10", "10", " lakh", "views on your brightest recent reel", "The solitaire", "ruby"],
    ["4200", "4,200", "+", "new admirers in one month", "Sapphire", "sapphire"],
  ];
  return (
    <div className="necklace" ref={ref}>
      <svg className="chain" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 8 C 180 120, 340 140, 500 140 S 820 120, 1000 8" pathLength="1" />
      </svg>
      {items.map(([n, text, suffix, label, name, tone]) => (
        <button className={`pendant ${tone}`} key={n} onClick={swing} aria-label={`${text}${suffix} ${label}`}>
          <span className="sway">
            <span className="link-chain" />
            <span className="medal">
              <b><span data-count={n}>{text}</span>{suffix}</b>
              <span>{label}</span>
            </span>
            <span className="drop" />
          </span>
          <em>{name}</em>
        </button>
      ))}
      <p className="caption">Tap a pendant ✦</p>
    </div>
  );
}

export default function Page() {
  const root = useRef(null);
  const [opened, setOpened] = useState(false);
  const [polished, setPolished] = useState(false);
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState("gold");
  const [seo, setSeo] = useState(false);
  const chosen = PLANS.find((p) => p.id === plan);
  const total = chosen.price + (seo ? 20000 : 0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((el) =>
        gsap.from(el, { y: 44, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.utils.toArray("[data-count]").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, { v: +el.dataset.count, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-IN")) });
      });
    }, root);
    return () => c.revert();
  }, []);

  useEffect(() => {
    if (opened) gsap.from(".heroCopy > *", { y: 30, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out" });
  }, [opened]);

  useEffect(() => {
    if (!step || step >= 3) return;
    const t = setTimeout(() => setStep(step + 1), 1100);
    return () => clearTimeout(t);
  }, [step]);

  useEffect(() => {
    gsap.fromTo(".tile", { rotationY: 90, opacity: 0 }, { rotationY: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: "power2.out" });
  }, [polished]);

  const choose = (e) => {
    burst(e.clientX, e.clientY);
    const msg = `Hi Prince, this is about the Copper Art proposal. I like the ${chosen.name} package${seo ? " with Website SEO" : ""} (${rupees(total)} per month).`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <main ref={root}>
      <Gate onOpen={() => setOpened(true)} />

      <section className="hero">
        <Ring look="gold" className="heroRing" />
        <div className="heroCopy">
          <img src="/img/copper-logo.jpg" alt="Copper Art Jewellery" className="logoPill" />
          <h2>Dimple, your jewellery already <em>shines.</em></h2>
          <p>We would like to give it the setting it deserves. With warm regards, from all of us at Mutant Technologies, Rajkot.</p>
          <p className="hint">Drag the ring ↔ &nbsp;·&nbsp; then scroll</p>
        </div>
      </section>

      <section>
        <p className="eyebrow reveal">The sparkle you already have</p>
        <h2 className="reveal">You built something rare.</h2>
        <Necklace />
      </section>

      <section className="velvet">
        <p className="eyebrow reveal">The setting</p>
        <h2 className="reveal">Every gem looks finer in the <em>right setting.</em></h2>
        <div className="toggle reveal">
          <button className={!polished ? "on" : ""} onClick={() => setPolished(false)}>Your page today</button>
          <button className={polished ? "on" : ""} onClick={(e) => { setPolished(true); burst(e.clientX, e.clientY); }}>Polish it ✦</button>
        </div>
        {polished ? (
          <>
            <div className="feed">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div className="tile" key={i}>
                  <img src={`/img/p${i}.jpg`} alt="" />
                  <span>{["Polki Edit", "The Swan", "Emerald Hour", "Bridal Green", "Chandbali", "Bangle Story"][i - 1]}</span>
                  <small>COPPER ART</small>
                </div>
              ))}
            </div>
            <p className="caption">A first idea of one look, made with photos from your website.</p>
          </>
        ) : (
          <img className="shot tile" src="/img/grid-copper.png" alt="Copper Art page today" />
        )}
        <h3 className="reveal">How others in Rajkot set their stones</h3>
        <div className="two">
          <img className="shot reveal" src="/img/grid-a.png" alt="Another Rajkot jewellery feed" />
          <img className="shot reveal" src="/img/grid-b.png" alt="Another Rajkot jewellery feed" />
        </div>
        <p className="caption reveal">One colour mood, one brand style. You keep your pink and your presenter, we bring the consistency.</p>
      </section>

      <section>
        <p className="eyebrow reveal">The hallmark</p>
        <h2 className="reveal">Words that help buyers find you.</h2>
        <div className="two">
          <div className="card reveal dim"><h4>A ring caption today</h4><p>92.5 Silver Jewellery Collection ✨<br />We have wide range of (gold, platinum, diamond, Monzonite collection)…<br />#viralpost #bangles #silver</p></div>
          <div className="card reveal glow"><h4>With us</h4><p>92.5 silver statement ring, made to be noticed ✨<br />See it at Copper Art Jewellery, Amin Marg, Rajkot.<br />DM “RING” for the price, or call +91 93774 88188.<br />#silverring #925silver #statementring #rajkot #copperartjewellery</p></div>
        </div>
      </section>

      <section className="velvet">
        <p className="eyebrow reveal">No admirer left waiting</p>
        <h2 className="reveal">Try it. Ask for the price.</h2>
        <div className="two demo reveal">
          <div className="phone">
            <img src="/img/p2.jpg" alt="Swan brooch" />
            {step === 0 && <button className="btn" onClick={() => setStep(1)}>Comment “price” 💬</button>}
            {step >= 1 && <div className="bubble me">price</div>}
            {step >= 2 && <div className="bubble">Thank you for asking ✨<br />Price: ₹ (your price)<br />See it on our website, or message us on WhatsApp.</div>}
          </div>
          <div>
            <div className="sheet">
              <div className="row head"><span>Name</span><span>Piece</span><span>Status</span></div>
              <div className={`row ${step >= 3 ? "new" : "empty"}`}>{step >= 3 ? <><span>@sample_buyer</span><span>Swan piece</span><span>To follow up</span></> : <span>Waiting for an enquiry…</span>}</div>
            </div>
            <p className="caption">Every enquiry lands in a Google Sheet shared with you: date, name, piece, price and follow-up.</p>
            {step >= 3 && <button className="link" onClick={() => setStep(0)}>Play it again ↺</button>}
          </div>
        </div>
      </section>

      <section>
        <p className="eyebrow reveal">More than reels</p>
        <h2 className="reveal">Three crafts, one workshop.</h2>
        <div className="three">
          {CRAFTS.map(([n, title, tag, items]) => (
            <div className="reveal" key={title}>
              <div className="card craft" onPointerMove={tilt} onPointerLeave={untilt}>
                <i>{n}</i><h4>{title}</h4><em>{tag}</em>
                <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
        <p className="lead reveal">Today about 88% of your Google visits in India come from people typing your name. In the US your website already appears for “kundan jadau jewellery”, though far down. We can work to move it up, for the countries you ship to.</p>
      </section>

      <section className="velvet" id="packages">
        <p className="eyebrow reveal">Monthly investment</p>
        <h2 className="reveal">Choose your <em>setting.</em></h2>
        <Ring look={plan} className="planRing" />
        <p className="ringLine">{chosen.line}</p>
        <div className="three plans">
          {PLANS.map((p) => (
            <div className="reveal" key={p.id}>
              <button className={`plan ${p.id} ${plan === p.id ? "on" : ""}`} aria-pressed={plan === p.id} onClick={(e) => { setPlan(p.id); burst(e.clientX, e.clientY); }} onPointerMove={tilt} onPointerLeave={untilt}>
                {p.best && <span className="tag">Recommended</span>}
                <h4>{p.name}</h4>
                <p><b>{p.reels}</b> reels &nbsp;·&nbsp; <b>{p.posts}</b> posts</p>
                <small>{p.note}</small>
                <div className="price">{rupees(p.price)}<small>per month</small></div>
              </button>
            </div>
          ))}
        </div>
        <div className="included reveal"><h4>In every package</h4><ul>{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <label className="seo reveal">
          <input type="checkbox" checked={seo} onChange={(e) => setSeo(e.target.checked)} />
          <span><b>Add Website SEO</b><br />Product pages, keywords, technical work, link review and a monthly report</span>
          <strong>₹20,000<small>per month</small></strong>
        </label>
        <div className="total reveal">
          <span>{chosen.name}{seo ? " + Website SEO" : ""}</span>
          <b><Money value={total} /><small> per month</small></b>
          <button className="btn" onClick={choose}>This one feels right ✦</button>
        </div>
        <p className="caption">Ads and ad spend are not included. Model fees and the auto-reply tool’s own subscription are extra.</p>
      </section>

      <section className="end">
        <h2 className="reveal">Let us craft it <em>together.</em></h2>
        <div className="logos reveal">
          <img src="/img/copper-logo.jpg" alt="Copper Art Jewellery" /><span>✦</span><img src="/img/mutant-logo.png" alt="Mutant Technologies" />
        </div>
        <p className="reveal">Prince Khimani · +91 99248 75594 · Rajkot</p>
        <p className="caption">Figures are from your public Instagram page and the Semrush tool on 24 December 2026. Tool figures are estimates.</p>
      </section>
    </main>
  );
}
