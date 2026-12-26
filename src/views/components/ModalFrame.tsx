import type * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";

/** Props contract for the accessible ModalFrame dialog wrapper. */
export interface IModalFrameProps {
  readonly open: boolean;
  readonly onOpenChange: (nextOpen: boolean) => void;
  readonly title: string;
  readonly description: string;
  readonly badgeNode?: React.ReactNode;
  readonly children: React.ReactNode;
  readonly footerNode?: React.ReactNode;
}

/**
 * Reusable accessible modal dialog built on Base UI `Dialog` with backdrop blur,
 * keyboard Escape handling, top-right dismiss trigger, and structured header/body/footer slots.
 */
export function ModalFrame({
  open,
  onOpenChange,
  title,
  description,
  badgeNode,
  children,
  footerNode,
}: IModalFrameProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Popup className="border-border text-gray-90 relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl transition-all duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <div className="flex items-start justify-between gap-4 p-6 pb-4">
              <div className="flex flex-col gap-1.5">
                {badgeNode && <div className="mb-1">{badgeNode}</div>}
                <Dialog.Title className="text-gray-90 text-xl font-bold">
                  {title}
                </Dialog.Title>
                <Dialog.Description className="regular-14 text-gray-50">
                  {description}
                </Dialog.Description>
              </div>

              <Dialog.Close
                aria-label="Close dialog"
                className="flex-center text-gray-30 hover:bg-gray-10 hover:text-gray-90 size-8 shrink-0 cursor-pointer rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-green-50"
              >
                <XIcon className="size-4" aria-hidden="true" />
              </Dialog.Close>
            </div>

            <div className="overflow-y-auto px-6 pb-6">{children}</div>

            {footerNode && (
              <div className="border-border bg-gray-10/40 flex flex-col-reverse gap-2 border-t px-6 py-4 sm:flex-row sm:justify-end">
                {footerNode}
              </div>
            )}
          </Dialog.Popup>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
