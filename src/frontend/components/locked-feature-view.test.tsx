import { renderToStaticMarkup } from 'react-dom/server';

import { LockedFeatureView } from './locked-feature-view';

describe('locked-feature-view', () => {
  it('should render the texts, every feature and both plan actions', () => {
    // When
    const html = renderToStaticMarkup(
      <LockedFeatureView
        icon={<svg />}
        title="Locked"
        description="Not in your plan"
        features={[
          { icon: <svg />, title: 'First', description: 'First description' },
          { icon: <svg />, title: 'Second', description: 'Second description' },
        ]}
        upgradePlanLabel="Upgrade plan"
        comparePlansLabel="Compare plans"
        onUpgradePlan={vi.fn()}
        onComparePlans={vi.fn()}
      />,
    );
    // Then
    expect(html).toContain('Locked');
    expect(html).toContain('Not in your plan');
    expect(html).toContain('First description');
    expect(html).toContain('Second description');
    expect(html).toContain('Upgrade plan');
    expect(html).toContain('Compare plans');
  });
});
