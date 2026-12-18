import { Check } from '@phosphor-icons/react';

import { Spinner } from '@/frontend/components/spinner';
import type { Language } from '@/frontend/core/i18n/i18n.types';

import type { VpnLocation } from '../../../../backend/features/vpn';
import { getCountryName } from '../services/get-country-name';
import { CountryFlag } from './country-flag';

type Props = {
  title: string;
  locations: VpnLocation[];
  selectedLocation: VpnLocation | undefined;
  pendingLocation?: VpnLocation;
  language: Language;
  disabled?: boolean;
  onSelect: (location: VpnLocation) => void;
};

export function LocationPicker({
  title,
  locations,
  selectedLocation,
  pendingLocation,
  language,
  disabled = false,
  onSelect,
}: Readonly<Props>) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-100">{title}</h2>
      <div role="radiogroup" aria-label={title} className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(12.5rem,1fr))] gap-3">
        {locations.map((location) => (
          <LocationOption
            key={location.zone}
            countryCode={location.countryCode}
            countryName={getCountryName({ countryCode: location.countryCode, language })}
            isSelected={location.zone === selectedLocation?.zone}
            isPending={location.zone === pendingLocation?.zone}
            disabled={disabled}
            onSelect={() => onSelect(location)}
          />
        ))}
      </div>
    </div>
  );
}

type LocationOptionProps = {
  countryCode: string;
  countryName: string;
  isSelected: boolean;
  isPending: boolean;
  disabled: boolean;
  onSelect: () => void;
};

function LocationOption({ countryCode, countryName, isSelected, isPending, disabled, onSelect }: Readonly<LocationOptionProps>) {
  const colors = isSelected ? 'border-primary bg-primary/10' : 'border-gray-20 bg-gray-5 enabled:hover:bg-gray-10';
  const dimming = isPending ? '' : 'disabled:opacity-60';

  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      aria-busy={isPending}
      disabled={disabled}
      onClick={onSelect}
      className={`flex h-11 items-center justify-start gap-2.5 rounded-xl border px-3 text-left text-sm font-semibold text-gray-100 enabled:cursor-pointer ${dimming} ${colors}`}>
      <CountryFlag countryCode={countryCode} countryName={countryName} />
      {/* Columns are wide enough for en/es/fr names; truncation only catches very long ones such as German. */}
      <span title={countryName} className="min-w-0 truncate">
        {countryName}
      </span>
      {isPending && <Spinner className="text-primary ml-auto h-4 w-4 shrink-0 animate-spin" />}
      {isSelected && !isPending && <Check size={16} className="text-primary ml-auto shrink-0" />}
    </button>
  );
}
