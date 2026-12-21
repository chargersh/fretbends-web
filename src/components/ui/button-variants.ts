import { twJoin } from "cn";

const purchase =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[1px] text-[16px] leading-none font-[850] tracking-[0.015em] uppercase fine-hover:[transform:translateY(-2px)]";

const regular =
  "min-h-14.5 gap-3 px-6.75 tablet:min-h-13 tablet:gap-2.25 tablet:px-5 phone:min-h-12.75 phone:gap-2 phone:px-4.25 small-phone:px-3";

const primary = "bg-primary text-button-ink fine-hover:bg-button-hover";

const variants = {
  default: twJoin(purchase, regular, primary),
  compact: twJoin(
    purchase,
    primary,
    "tablet:gap-2.25 phone:min-h-10.25 phone:gap-2 phone:px-3.75 phone:text-[12px] small-phone:px-3 min-h-11.25 gap-3 px-5.25"
  ),
  checkout: twJoin(purchase, regular, "bg-base text-white"),
  media:
    "flex h-10.5 min-w-10.5 items-center justify-center rounded-[50%] border border-media-border bg-media text-white [backdrop-filter:blur(8px)] fine-hover:bg-media-hover",
  camera:
    "min-h-11 border border-nav px-3.75 py-2.5 text-caption font-strong aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-camera-ink phone:flex-auto phone:px-1.5 fine-hover:aria-[pressed=false]:text-accent",
};

export type ButtonVariant = keyof typeof variants;

export const buttonVariants = (variant: ButtonVariant = "default") =>
  variants[variant];
