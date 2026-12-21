import { cn } from "cn";
import Image from "next/image";

import { Buy } from "./offer";

const bar = "relative z-3 m-auto flex w-(--frame) items-center justify-between";

const Logo = () => (
  <a
    className="phone:gap-1.5 phone:text-compact small-phone:text-logo-small text-logo font-heavy tracking-logo flex items-center gap-2.25 leading-none"
    href="#top"
  >
    <Image
      className="rounded-logo h-auto w-[1.42em]"
      unoptimized
      width={42}
      height={42}
      alt=""
      src="/icon.svg"
    />
    Fretbends
  </a>
);

export const Header = () => (
  <header
    className={cn(
      bar,
      "phone:min-h-17 phone:text-small font-strong border-nav min-h-21 gap-10 border-b"
    )}
  >
    <Logo />
    <nav
      className="tablet:gap-4.5 tablet:text-small phone:hidden [&_a]:fine-hover:text-accent gap-nav text-body font-book ml-auto flex items-center"
      aria-label="Main"
    >
      <a href="#method">How it works</a>
      <a href="#guitars">Guitars</a>
      <a href="#course">Course</a>
      <a href="#faq">FAQ</a>
    </nav>
    <a className="text-accent" href="#pricing">
      Kit + course ↘
    </a>
  </header>
);

export const Footer = () => (
  <footer
    className={cn(bar, "phone:min-h-23 border-border min-h-31.5 border-t")}
  >
    <Logo />
    <a className="phone:hidden fine-hover:text-accent" href="#top">
      Back to top ↑
    </a>
    <Buy compact />
  </footer>
);
