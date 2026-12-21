import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button-variants";
import { faq, included, price, previousPrice } from "@/content/offer";

import styles from "./offer.module.css";
import s from "./record.module.css";

const checkout = process.env.CHECKOUT_URL?.trim();
const canBuy = checkout !== undefined && checkout !== "";
const offerLabel = canBuy ? "Get the kit + course" : "See what’s included";
const footerLabel = canBuy ? "Get the kit" : "View kit";

export const Buy = ({ compact = false }: { compact?: boolean }) => (
  <a
    href="#pricing"
    className={buttonVariants(compact ? "compact" : "default")}
  >
    {compact ? footerLabel : offerLabel}
    <span className="phone:pl-2 border-price-rule border-l pl-3">{price}</span>
  </a>
);

export const Questions = () => (
  <section
    className={cn(
      styles.faq,
      "phone:py-15.5 py-faq m-auto w-(--frame) max-w-230"
    )}
    id="faq"
  >
    <h2 className="text-accent mb-11.5">Before you buy</h2>
    <div>
      {faq.map(([q, a]) => (
        <details
          key={q}
          className="border-border border-b first:[&_summary]:pt-0"
        >
          <summary className="fine-hover:text-accent text-question leading-question font-book tracking-question flex list-none items-center justify-between gap-5 py-5.25">
            {q}
          </summary>
          <p className="pr-inset max-w-[38em] pb-5.75">{a}</p>
        </details>
      ))}
    </div>
  </section>
);

export const Offer = () => (
  <section className="py-gutter scroll-mt-0" id="pricing">
    <div
      className={cn(
        styles.ticket,
        "phone:block phone:px-wide-gutter phone:py-10 gap-ticket bg-ticket p-offer text-ticket-ink relative m-auto grid w-(--frame) grid-cols-[1fr_1.25fr] items-center"
      )}
    >
      <div className="phone:mb-8 phone:border-0 phone:border-b-2 phone:border-dashed phone:border-perforation phone:pr-0 phone:pb-8 pr-columns">
        <Record />
        <h2 className="text-product">Fretbends Creator Kit</h2>
        <p className="text-label mt-3">
          Pay once. Make as many reels as you like.
        </p>
      </div>
      <div>
        <ul className="grid list-none gap-2.5">
          {included.map((item) => (
            <li
              key={item}
              className="text-body leading-list flex items-baseline gap-3"
            >
              <svg
                className="text-accent mt-0.75 w-4.5 flex-none self-start"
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
        <div className="border-border mt-6.5 mb-3.5 flex items-center justify-between gap-3.75 border-t pt-5.5">
          <div className="text-price font-strong tracking-price leading-none whitespace-nowrap">
            {price}{" "}
            <del className="text-copy text-previous font-normal">
              {previousPrice}
            </del>
          </div>
          {canBuy ? (
            <a className={buttonVariants("checkout")} href={checkout}>
              Get the kit
            </a>
          ) : (
            <span className="text-copy phone:text-small text-caption text-right">
              Checkout coming soon
            </span>
          )}
        </div>
        <small className="text-copy text-small leading-note block">
          You’ll need a computer and an AI coding assistant. Your assistant may
          charge separately.
        </small>
      </div>
    </div>
  </section>
);

const Record = () => (
  <div
    className={cn(
      s.record,
      "phone:mb-7.5 phone:w-[84%] mx-auto mb-10.5 max-w-120"
    )}
    aria-hidden="true"
  >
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
