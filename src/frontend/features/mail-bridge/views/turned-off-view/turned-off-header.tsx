import { IconHeader } from '@/frontend/components/icon-header';

import { EnvelopeIcon } from '../../icons/envelope-icon';

type Props = {
  accountEmail: string;
  title: string;
  description: string;
};

export function TurnedOffHeader({ accountEmail, title, description }: Readonly<Props>) {
  const [descriptionStart, descriptionEnd] = description.split(accountEmail);

  return (
    <IconHeader icon={<EnvelopeIcon size={24} />} title={title}>
      {descriptionStart}
      <strong className="text-gray-100">{accountEmail}</strong>
      {descriptionEnd}
    </IconHeader>
  );
}
