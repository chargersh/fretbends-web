import Image from "next/image";

import { faq, included, price, previousPrice } from "../offer";

import s from "../record.module.css";

export const Logo = () => (
  <a data-kit="logo" href="#top">
    <Image unoptimized width={42} height={42} alt="" src="/icon.svg" />
    Fretbends
  </a>
);

const checkout = process.env.CHECKOUT_URL?.trim();
const canBuy = checkout !== undefined && checkout !== "";

const offerLabel = canBuy ? "Get the kit + course" : "See what’s included";

export const Buy = ({ label = offerLabel }: { label?: string }) => (
  <a href="#pricing" data-kit="buy">
    {label}
    <span>{price}</span>
  </a>
);

export const Questions = () => (
  <section data-kit="faq" id="faq">
    <h2>Before you buy</h2>
    <div>
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  </section>
);

export const Offer = () => (
  <section data-kit="offer" id="pricing">
    <div data-kit="box">
      <div data-kit="product">
        <Record />
        <h2>Fretbends Creator Kit</h2>
        <p>Pay once. Make as many reels as you like.</p>
      </div>
      <div data-kit="package">
        <ul>
          {included.map((item) => (
            <li key={item}>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 10 5 5L17 5" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <div data-kit="total">
          <div>
            {price} <del>{previousPrice}</del>
          </div>
          {canBuy ? (
            <a data-kit="buy" href={checkout}>
              Get the kit
            </a>
          ) : (
            <span>Checkout coming soon</span>
          )}
        </div>
        <small>
          You’ll need a computer and an AI coding assistant. Your assistant may
          charge separately.
        </small>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer data-kit="end">
    <Logo />
    <a href="#top">Back to top ↑</a>
    <Buy label={canBuy ? "Get the kit" : "View kit"} />
  </footer>
);

const Record = () => (
  <div className={s.record} aria-hidden="true">
    <div className={s.disc} />
    <div className={s.sleeve}>
      <div>Fretbends</div>
      <svg
        viewBox="0 0 360 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M-8 ${60 + i * 20} H90 C155 ${60 + i * 20} 182 ${-25 + 34 * i} 246 ${16 + 30 * i} S320 ${58 + i * 20} 370 ${54 + i * 20}`}
          />
        ))}
      </svg>
      <b>Creator Kit</b>
      <span>Guitar &amp; Bass</span>
    </div>
  </div>
);
