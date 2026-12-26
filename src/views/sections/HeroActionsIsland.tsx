import { useHeroPresenter } from "@presenters/hero.presenter";
import { ActionButton } from "@views/components/ActionButton";
import { WalkthroughDialog } from "@views/components/WalkthroughDialog";

/** Props contract for the interactive HeroActionsIsland CTA group. */
export interface IHeroActionsIslandProps {
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: string;
  readonly secondaryCtaLabel: string;
  readonly howItWorksSteps: readonly string[];
}

/**
 * Interactive Hero CTA button bar subscribing to `useHeroPresenter()`.
 * Renders the primary Download App link, the "How we work?" play trigger,
 * and the accessible WalkthroughDialog modal.
 */
export function HeroActionsIsland({
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  howItWorksSteps,
}: IHeroActionsIslandProps) {
  const { state, actions } = useHeroPresenter();
  const { howItWorksOpen } = state;
  const { setHowItWorksOpen } = actions;

  return (
    <>
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <ActionButton title={primaryCtaLabel} tone="green" href={primaryCtaHref} />
        <ActionButton
          title={secondaryCtaLabel}
          iconSrc="/icons/play.svg"
          tone="whiteText"
          onClick={() => setHowItWorksOpen(true)}
        />
      </div>

      <WalkthroughDialog
        open={howItWorksOpen}
        onOpenChange={setHowItWorksOpen}
        steps={howItWorksSteps}
        primaryCtaHref={primaryCtaHref}
      />
    </>
  );
}
