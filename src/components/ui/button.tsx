import { cn } from "cn";
import type { ComponentProps } from "react";

import { buttonVariants } from "./button-variants";
import type { ButtonVariant } from "./button-variants";

export const Button = ({
  className,
  variant,
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) => (
  <button
    data-slot="button"
    type="button"
    className={cn(buttonVariants(variant), className)}
    {...props}
  />
);
