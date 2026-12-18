import type { ReactNode } from 'react';

type Feature = {
  icon: ReactNode;
  title: string;
  description: string;
};

type Props = {
  icon: ReactNode;
  title: string;
  description: string;
  features: Feature[];
  upgradePlanLabel: string;
  comparePlansLabel: string;
  onUpgradePlan: () => void;
  onComparePlans: () => void;
};

export function LockedFeatureView({
  icon,
  title,
  description,
  features,
  upgradePlanLabel,
  comparePlansLabel,
  onUpgradePlan,
  onComparePlans,
}: Readonly<Props>) {
  return (
    <section className="flex h-full w-full flex-col items-center overflow-auto px-8 py-9 text-center">
      <div className="border-gray-20 text-gray-70 grid h-12 w-12 place-items-center rounded-xl border">{icon}</div>
      <h1 className="mt-5 text-[22px] font-semibold tracking-tight text-gray-100">{title}</h1>
      <p className="text-gray-70 mt-2 max-w-[490px] text-[14px] leading-relaxed">{description}</p>
      <div className="mt-6 grid w-full max-w-[630px] grid-cols-3 gap-3 text-left">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button onClick={onUpgradePlan} className="bg-primary h-10 cursor-pointer rounded-lg px-5 text-sm font-semibold text-white">
          {upgradePlanLabel}
        </button>
        <button onClick={onComparePlans} className="text-primary cursor-pointer text-sm font-semibold">
          {comparePlansLabel}
        </button>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description }: Readonly<Feature>) {
  return (
    <div className="border-gray-20 bg-gray-1 rounded-[10px] border p-4">
      <span className="text-gray-70">{icon}</span>
      <div className="mt-3 text-sm font-semibold text-gray-100">{title}</div>
      <div className="text-gray-60 mt-1 text-[13px] leading-snug">{description}</div>
    </div>
  );
}
