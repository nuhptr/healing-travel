import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { mergeClassNames } from "@lib/class-names";

/**
 * Brand-specific button and link visual variants following the Open/Closed Principle.
 */
const actionButtonVariants = cva(
  "inline-flex min-h-13 cursor-pointer items-center justify-center gap-3 rounded-full border text-base font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-50 disabled:pointer-events-none disabled:opacity-50 sm:min-h-14",
  {
    variants: {
      tone: {
        green: "border-green-50 bg-green-50 px-8 py-4 text-white hover:bg-green-50/90",
        dark: "min-h-12 border-green-90 bg-green-90 px-7 py-3 text-white hover:bg-black sm:min-h-12",
        white: "border-white bg-white px-8 py-4 text-green-50 hover:bg-gray-10",
        whiteText: "border-transparent bg-white px-8 py-4 text-gray-90 hover:bg-gray-10",
        darkOutline:
          "border-gray-20 bg-green-90 px-8 py-4 text-white hover:border-white hover:bg-black",
      },
    },
    defaultVariants: {
      tone: "green",
    },
  },
);

/** Props contract for the interactive ActionButton React component. */
export interface IActionButtonProps extends VariantProps<typeof actionButtonVariants> {
  readonly title: string;
  readonly href?: string;
  readonly iconSrc?: string;
  readonly iconNode?: React.ReactNode;
  readonly fullWidth?: boolean;
  readonly className?: string;
  readonly disabled?: boolean;
  readonly buttonType?: "button" | "submit" | "reset";
  readonly onClick?: () => void;
}

/**
 * Renders a Healing Travel branded action link or interactive button inside React islands.
 * Supports optional icon asset or Lucide icon node and extends styling via `tone` variants (OCP).
 */
export function ActionButton({
  title,
  href,
  iconSrc,
  iconNode,
  tone,
  fullWidth = false,
  className,
  disabled = false,
  buttonType = "button",
  onClick,
}: IActionButtonProps) {
  const resolvedClassName = mergeClassNames(
    actionButtonVariants({ tone }),
    fullWidth && "w-full shrink flex-1",
    className,
  );

  const contentNode = (
    <>
      {iconSrc ? (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          className="size-6 shrink-0"
          loading="eager"
        />
      ) : (
        iconNode
      )}
      <span className="bold-16 whitespace-nowrap">{title}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={resolvedClassName} onClick={onClick}>
        {contentNode}
      </a>
    );
  }

  return (
    <button
      type={buttonType}
      disabled={disabled}
      onClick={onClick}
      className={resolvedClassName}
    >
      {contentNode}
    </button>
  );
}
