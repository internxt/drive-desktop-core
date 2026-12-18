import { hasFlag } from 'country-flag-icons';
import * as Flags from 'country-flag-icons/react/3x2';

type Props = {
  countryCode: string;
  countryName: string;
};

export function CountryFlag({ countryCode, countryName }: Readonly<Props>) {
  if (!hasFlag(countryCode)) return null;

  const Flag = Flags[countryCode as keyof typeof Flags];
  return (
    <span className="relative inline-flex h-4 w-6 shrink-0 overflow-hidden rounded-[3px]">
      {/* The flag SVGs paint their colours over a white rectangle, so at small sizes the antialiased edge leaks a
          white fringe. Scaling past the clip hides it, and the inset border gives white-edged flags a visible edge. */}
      <Flag title={countryName} className="h-full w-full scale-105" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[3px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]" />
    </span>
  );
}
