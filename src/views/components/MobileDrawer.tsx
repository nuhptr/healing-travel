import { Dialog } from "@base-ui/react/dialog";
import { UserIcon, XIcon } from "lucide-react";

import { mergeClassNames } from "@lib/class-names";
import type { INavigationModel } from "@models/travel.model";
import { ActionButton } from "@views/components/ActionButton";

/** Props contract for the passive MobileDrawer slide-over navigation view. */
export interface IMobileDrawerProps {
  readonly open: boolean;
  readonly onOpenChange: (nextOpen: boolean) => void;
  readonly navigationModel: INavigationModel;
  readonly activeKey: string;
  readonly onSelectLink: (linkKey: string) => void;
  readonly onOpenLogin: () => void;
}

/**
 * Passive MVP right-side slide-over sheet for mobile navigation and member login entry.
 * Delegates all state mutations to injected presenter callbacks.
 */
export function MobileDrawer({
  open,
  onOpenChange,
  navigationModel,
  activeKey,
  onSelectLink,
  onOpenLogin,
}: IMobileDrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="border-border fixed inset-y-0 right-0 z-50 flex h-svh w-full max-w-sm flex-col border-l bg-white shadow-2xl transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full">
          <div className="border-border flex items-start justify-between gap-4 border-b p-6">
            <div className="flex flex-col gap-1">
              <Dialog.Title className="bold-20 text-gray-90">
                {navigationModel.brandName}
              </Dialog.Title>
              <Dialog.Description className="regular-14 text-gray-50">
                Explore camping trails, guides, and mobile app features.
              </Dialog.Description>
            </div>

            <Dialog.Close
              aria-label="Close navigation menu"
              className="flex-center text-gray-30 hover:bg-gray-10 hover:text-gray-90 size-8 shrink-0 cursor-pointer rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-green-50"
            >
              <XIcon className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <ul className="flex flex-col gap-2">
              {navigationModel.links.map((navigationLink) => {
                const isActive = activeKey === navigationLink.key;

                return (
                  <li key={navigationLink.key}>
                    <a
                      href={navigationLink.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => onSelectLink(navigationLink.key)}
                      className={mergeClassNames(
                        "hover:bg-muted hover:text-gray-90 flex items-center justify-between rounded-xl px-4 py-3 text-base text-gray-50 transition-colors",
                        isActive &&
                          "text-gray-90 bg-green-50/10 font-bold underline decoration-green-50 decoration-2 underline-offset-4",
                      )}
                    >
                      <span>{navigationLink.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-border bg-gray-10/40 border-t p-6">
            <ActionButton
              title={navigationModel.loginLabel}
              tone="dark"
              fullWidth
              iconNode={<UserIcon className="size-4" aria-hidden="true" />}
              onClick={onOpenLogin}
            />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
