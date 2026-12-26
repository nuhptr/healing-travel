import { CompassIcon } from "lucide-react";

import { ModalFrame } from "@views/components/ModalFrame";

/** Props contract for the passive WalkthroughDialog onboarding guide modal. */
export interface IWalkthroughDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (nextOpen: boolean) => void;
  readonly steps: readonly string[];
  readonly primaryCtaHref: string;
}

/**
 * Passive MVP walkthrough dialog explaining how Healing Travel works offline,
 * displaying numbered onboarding steps and a direct CTA to download the mobile app.
 */
export function WalkthroughDialog({
  open,
  onOpenChange,
  steps,
  primaryCtaHref,
}: IWalkthroughDialogProps) {
  const guideBadge = (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50/10 px-2.5 py-1 text-xs font-semibold text-green-50">
      <CompassIcon className="size-3.5" aria-hidden="true" />
      Healing Travel Guide
    </span>
  );

  const footerActions = (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(false)}
        className="border-border text-gray-90 hover:bg-gray-10 cursor-pointer rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold transition-colors"
      >
        Close
      </button>
      <a
        href={primaryCtaHref}
        onClick={() => onOpenChange(false)}
        className="inline-flex items-center justify-center rounded-xl bg-green-50 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-50/90"
      >
        Get the App
      </a>
    </>
  );

  return (
    <ModalFrame
      open={open}
      onOpenChange={onOpenChange}
      title="How Healing Travel Works"
      description="Plan, navigate, and share mountain camping trips even without cellular coverage."
      badgeNode={guideBadge}
      footerNode={footerActions}
    >
      <ol className="flex flex-col gap-4">
        {steps.map((stepDescription, stepIndex) => (
          <li
            key={stepDescription}
            className="border-border/70 bg-muted/40 flex items-start gap-3 rounded-xl border p-3.5"
          >
            <span className="flex-center size-7 shrink-0 rounded-full bg-green-50 text-sm font-bold text-white">
              {stepIndex + 1}
            </span>
            <p className="regular-14 leading-relaxed text-gray-50">{stepDescription}</p>
          </li>
        ))}
      </ol>
    </ModalFrame>
  );
}
