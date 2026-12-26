import { MapPinIcon, XIcon } from "lucide-react";

import type { IHeroLocationCard } from "@models/travel.model";
import { useHeroPresenter } from "@presenters/hero.presenter";

/** Props contract for the interactive HeroLocationCard island. */
export interface IHeroLocationCardProps {
  readonly locationCard: IHeroLocationCard;
}

/**
 * Interactive Hero telemetry card React island subscribing to `useHeroPresenter()`.
 * Allows visitors to dismiss the floating dark camp telemetry overlay and restore it via a pill button.
 */
export function HeroLocationCard({ locationCard }: IHeroLocationCardProps) {
  const { state, actions } = useHeroPresenter();
  const { locationCardVisible } = state;
  const { dismissLocationCard, restoreLocationCard } = actions;

  if (!locationCardVisible) {
    return (
      <button
        type="button"
        onClick={restoreLocationCard}
        className="bg-green-90 relative z-20 inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-50"
      >
        <MapPinIcon className="size-4 text-green-50" aria-hidden="true" />
        <span>Show {locationCard.title}</span>
      </button>
    );
  }

  return (
    <div className="bg-green-90 relative z-20 flex w-67 flex-col gap-6 rounded-3xl border border-white/10 p-7 text-white shadow-xl">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col">
          <p className="regular-16 text-gray-20">{locationCard.label}</p>
          <p className="bold-20 text-white">{locationCard.title}</p>
        </div>

        <button
          type="button"
          onClick={dismissLocationCard}
          aria-label={`Hide ${locationCard.title} telemetry card`}
          className="flex-center text-gray-20 size-8 shrink-0 cursor-pointer rounded-full transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-green-50"
        >
          <XIcon className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-between gap-4">
        {locationCard.metrics.map((metricEntry) => (
          <div key={metricEntry.label} className="flex flex-col">
            <p className="regular-16 text-gray-20">{metricEntry.label}</p>
            <p className="bold-20 text-white">{metricEntry.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
