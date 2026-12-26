import { MenuIcon, UserIcon } from "lucide-react";

import { mergeClassNames } from "@lib/class-names";
import type { INavigationModel } from "@models/travel.model";
import { useNavigationPresenter } from "@presenters/navigation.presenter";
import { ActionButton } from "@views/components/ActionButton";
import { LoginDialog } from "@views/components/LoginDialog";
import { MobileDrawer } from "@views/components/MobileDrawer";

/** Props contract for the interactive NavbarIsland site header. */
export interface INavbarIslandProps {
  readonly navigationModel: INavigationModel;
}

/**
 * Interactive site navigation bar island subscribing to `useNavigationPresenter()`.
 * Renders semantic `<header>` / `<nav>` landmarks, desktop navigation links,
 * a mobile slide-over drawer, and an inline member sign-in dialog.
 */
export function NavbarIsland({ navigationModel }: INavbarIslandProps) {
  const { state, actions } = useNavigationPresenter();

  return (
    <header className="relative z-30">
      <nav
        aria-label="Primary"
        className="flex-between max-container padding-container py-5"
      >
        <a
          href="/"
          aria-label={`${navigationModel.brandName} Home`}
          className="inline-flex items-center focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-50"
        >
          <img
            src={navigationModel.brandLogoSrc}
            alt={`${navigationModel.brandName} Logo`}
            width={74}
            height={29}
            className="h-auto w-auto"
            loading="eager"
            fetchPriority="high"
          />
        </a>

        <ul className="hidden h-full items-center gap-10 lg:flex xl:gap-12">
          {navigationModel.links.map((navigationLink) => {
            const isActive = state.activeKey === navigationLink.key;

            return (
              <li key={navigationLink.key}>
                <a
                  href={navigationLink.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => actions.selectNavigationLink(navigationLink.key)}
                  className={mergeClassNames(
                    "regular-16 flex-center hover:text-gray-90 relative pb-1.5 text-gray-50 transition-colors focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-50",
                    isActive &&
                      "text-gray-90 font-bold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-green-50",
                  )}
                >
                  {navigationLink.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex">
          <ActionButton
            title={navigationModel.loginLabel}
            tone="dark"
            iconNode={<UserIcon className="size-4" aria-hidden="true" />}
            onClick={() => actions.setLoginDialogOpen(true)}
          />
        </div>

        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={state.mobileMenuOpen}
          onClick={() => actions.setMobileMenuOpen(true)}
          className="flex-center text-gray-90 hover:bg-gray-10 size-11 cursor-pointer rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-green-50 lg:hidden"
        >
          <MenuIcon className="size-6" aria-hidden="true" />
        </button>
      </nav>

      <MobileDrawer
        open={state.mobileMenuOpen}
        onOpenChange={actions.setMobileMenuOpen}
        navigationModel={navigationModel}
        activeKey={state.activeKey}
        onSelectLink={actions.selectNavigationLink}
        onOpenLogin={actions.openLoginFromDrawer}
      />

      <LoginDialog
        open={state.loginDialogOpen}
        onOpenChange={actions.setLoginDialogOpen}
        brandName={navigationModel.brandName}
        loginSubmitted={state.loginSubmitted}
        onSubmitLogin={actions.submitLogin}
      />
    </header>
  );
}
