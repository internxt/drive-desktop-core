import type { Language } from '@/frontend/core/i18n/i18n.types';

type Props = {
  countryCode: string;
  language: Language;
};

export function getCountryName({ countryCode, language }: Props) {
  try {
    return new Intl.DisplayNames([language], { type: 'region' }).of(countryCode) ?? countryCode;
  } catch {
    return countryCode;
  }
}
