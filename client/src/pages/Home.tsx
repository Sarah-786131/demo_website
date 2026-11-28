import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Coffee,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  X,
} from "lucide-react";

const menuItems = {
  Coffee: [
    { name: "House espresso", note: "Chocolate · orange · caramel", price: "$3.75" },
    { name: "Cedar latte", note: "Double espresso · softly steamed milk", price: "$5.50" },
    { name: "Maple oat cappuccino", note: "Local maple · oat milk · cinnamon", price: "$5.75" },
    { name: "Rainier pour-over", note: "Rotating single origin · brewed to order", price: "$6.00" },
  ],
  Tea: [
    { name: "Jasmine green", note: "Whole-leaf · gently floral", price: "$4.25" },
    { name: "Foggy morning", note: "Earl Grey · steamed milk · vanilla", price: "$5.25" },
    { name: "Ginger & honey", note: "Fresh ginger · local honey · lemon", price: "$4.75" },
  ],
  Bakery: [
    { name: "Butter croissant", note: "Laminated before sunrise, every day", price: "$4.50" },
    { name: "Cardamom morning bun", note: "Orange sugar · freshly baked", price: "$5.00" },
    { name: "Seasonal hand pie", note: "Market fruit · flaky all-butter crust", price: "$5.75" },
  ],
};

type MenuCategory = keyof typeof menuItems;

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#top" aria-label="Cedar and Steam, home">
      <span className="brand-symbol" aria-hidden="true"><span /><span /><span /></span>
      <span className="brand-name">cedar <i>&</i> steam</span>
    </a>
  );
}

export default function Home() {
  const [category, setCategory] = useState<MenuCategory>("Coffee");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const closeNav = () => setMobileNavOpen(false);
  const navLinks = [
    ["Our menu", "#menu"],
    ["Our story", "#story"],
    ["Find us", "#visit"],
  ];

  return (
    <main id="top">
      <div className="topline">
        <span>GOOD MORNINGS, BALLARD.</span>
        <span className="topline-note">Small batch coffee, big neighborhood energy <span aria-hidden="true">✳</span></span>
        <a href="#visit">Come on in <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#menu">Explore the menu <ArrowRight size={15} /></a>
        <button className="mobile-toggle" aria-label={mobileNavOpen ? "Close menu" : "Open menu"} aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((open) => !open)}>
          {mobileNavOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
        {mobileNavOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navLinks.map(([label, href]) => <a href={href} key={href} onClick={closeNav}>{label}<ArrowRight size={16} /></a>)}<a href="#visit" onClick={closeNav}>Hours & location<ArrowRight size={16} /></a></nav>}
      </header>

      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-rule" /> YOUR NEW LITTLE CORNER OF SEATTLE</div>
          <h1 id="hero-heading">A slower<br />kind of <em>morning.</em></h1>
          <p className="hero-description">Thoughtfully sourced coffee, something warm from the oven, and a little room to stay awhile.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#menu">Find your cup <ArrowRight size={16} /></a>
            <a className="text-link" href="#story">A little about us <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note"><span className="note-spark">✳</span><span>Roasted for here.<br /><strong>Made for your every day.</strong></span></div>
        </div>
        <div className="hero-photo-wrap">
          <img className="hero-photo" src="/manus-storage/async-images/pCpwHprY7zzHlW9tgdz3jU/image-1.webp" alt="Soft morning light across the warm wood counter of a neighborhood coffee shop" />
          <div className="photo-caption"><span className="caption-dot" /> FRESH POUR, EASY PACE <span>—</span> BALLARD, SEATTLE</div>
          <div className="photo-stamp" aria-hidden="true"><span>TAKE</span><strong>your<br />time</strong><span>✳</span></div>
        </div>
        <div className="hero-side-label">GOOD THINGS ARE BREWING — EST. EVERY MORNING</div>
        <a className="scroll-cue" href="#menu" aria-label="Scroll to the menu"><span>SCROLL A LITTLE</span><ArrowDown size={14} /></a>
      </section>

      <div className="ticker" aria-label="Shop values">
        <div className="ticker-inner"><span>GOOD COFFEE, NO FUSS</span><i>✳</i><span>LOCAL WHENEVER WE CAN</span><i>✳</i><span>ALWAYS ROOM AT THE TABLE</span><i>✳</i><span>GOOD COFFEE, NO FUSS</span><i>✳</i><span>LOCAL WHENEVER WE CAN</span><i>✳</i><span>ALWAYS ROOM AT THE TABLE</span><i>✳</i></div>
      </div>

      <section className="menu-section section-pad" id="menu" aria-labelledby="menu-heading">
        <div className="section-heading menu-heading">
          <div><div className="eyebrow"><span className="eyebrow-rule" /> THE GOOD STUFF</div><h2 id="menu-heading">A few things<br /><em>we do well.</em></h2></div>
          <p>Easy favorites, made with care. Our beans change with the seasons, but the welcome stays the same.</p>
        </div>
        <div className="menu-layout">
          <div className="menu-aside">
            <div className="menu-illustration"><Coffee size={41} strokeWidth={1.1} /><span>POURED<br />WITH CARE</span></div>
            <p className="menu-aside-note">Everything is made to order, with good ingredients and a little patience.</p>
            <a className="menu-small-link" href="#visit">Drop by for today's specials <ArrowUpRight size={15} /></a>
          </div>
          <div className="menu-list-wrap">
            <div className="menu-tabs" role="tablist" aria-label="Menu categories">
              {(Object.keys(menuItems) as MenuCategory[]).map((item) => <button key={item} type="button" className={`menu-tab ${category === item ? "active" : ""}`} role="tab" aria-selected={category === item} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <div role="tabpanel" className="menu-items" key={category}>
              {menuItems[category].map((item, index) => <article className="menu-item" key={item.name}>
                <span className="item-index">0{index + 1}</span><div className="item-copy"><h3>{item.name}</h3><p>{item.note}</p></div><span className="item-dots" aria-hidden="true" /><span className="item-price">{item.price}</span>
              </article>)}
            </div>
            <p className="menu-footnote">A little note: alt milk +$0.75 <span>·</span> Seasonal things come and go <span>·</span> Ask us what’s fresh</p>
          </div>
        </div>
      </section>

      <section className="interlude" aria-label="Our approach">
        <div className="interlude-inner"><span className="interlude-star">✳</span><p>Not in a hurry.<br />Just <em>really good coffee.</em></p><span className="interlude-small">A NEIGHBORHOOD PLACE<br />FOR THE IN-BETWEEN MOMENTS</span></div>
      </section>

      <section className="story-section section-pad" id="story" aria-labelledby="story-heading">
        <div className="story-image"><img src="/manus-storage/async-images/pCpwHprY7zzHlW9tgdz3jU/image-2.webp" alt="Freshly baked croissants and a cardamom bun beside a cup of coffee" /><span className="image-label">BAKED HERE. GONE BY NOON.</span><span className="image-number">01 / 03</span></div>
        <div className="story-copy"><div className="eyebrow"><span className="eyebrow-rule" /> A GOOD PLACE TO LAND</div><h2 id="story-heading">A little more<br />neighborly.<br /><em>A lot more cozy.</em></h2><p className="story-lede">Cedar & Steam started with a simple thought: the best part of the day might be the first ten minutes of it.</p><p className="story-body">So we made a place for those ten minutes. We're a small, independently minded coffee shop on Ballard Ave — pouring excellent coffee, baking a few good things, and learning our neighbors' names one cup at a time.</p><a className="text-link story-link" href="#visit">Come say hello <ArrowRight size={15} /></a><div className="story-signature"><span className="signature-line" /><span>A seat is always yours.</span></div></div>
      </section>

      <section className="visit-section" id="visit" aria-labelledby="visit-heading">
        <div className="visit-top"><div className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> THE DOOR'S OPEN</div><h2 id="visit-heading">Come on <em>over.</em></h2><p>We're right where the neighborhood meets its morning.</p></div>
        <div className="visit-content">
          <div className="visit-card address-card"><span className="card-kicker">FIND OUR LITTLE CORNER</span><MapPin size={21} strokeWidth={1.5} /><h3>Ballard Ave NW</h3><p>Seattle, WA 98107<br />Right in the heart of Ballard</p><a href="https://maps.google.com/?q=Ballard+Ave+NW,+Seattle,+WA+98107" target="_blank" rel="noreferrer" className="visit-link">Get directions <ArrowUpRight size={15} /></a></div>
          <div className="visit-card hours-card"><span className="card-kicker">WHENEVER YOU NEED A CUP</span><Clock3 size={21} strokeWidth={1.5} /><div className="hours-row"><span>Monday — Friday</span><strong>7:00 am — 4:00 pm</strong></div><div className="hours-row"><span>Saturday — Sunday</span><strong>8:00 am — 4:00 pm</strong></div><p className="hours-note">The kettle's on. Come as you are.</p></div>
          <div className="visit-card social-card"><span className="card-kicker">A LITTLE MORE CEDAR</span><Instagram size={21} strokeWidth={1.5} /><h3>See what's brewing.</h3><p>Follow along for the daily pour, fresh bakes, and neighborhood hellos.</p><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="visit-link">Find us on Instagram <ArrowUpRight size={15} /></a></div>
        </div>
        <div className="visit-footerline"><span>WALK IN. TAKE A BREATH.</span><span>STAY A LITTLE WHILE. <i>✳</i></span></div>
      </section>

      <footer className="site-footer"><div className="footer-main"><div><BrandMark light /><p className="footer-tag">A neighborhood coffee kind of place.</p></div><div className="footer-note"><span>GOOD COFFEE IS BETTER TOGETHER.</span><span>BALLARD, SEATTLE · MADE WITH HEART</span></div><a className="back-top" href="#top" aria-label="Back to the top">↑</a></div><div className="footer-bottom"><span>© 2026 CEDAR & STEAM COFFEE</span><span>TAKE YOUR TIME. WE'LL BE HERE.</span><span>SEATTLE, WASHINGTON</span></div></footer>
    </main>
  );
}
