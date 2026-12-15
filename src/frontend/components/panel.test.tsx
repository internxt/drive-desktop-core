import { renderToStaticMarkup } from 'react-dom/server';

import { Panel } from './panel';

describe('panel', () => {
  it('should render a neutral panel by default', () => {
    // When
    const html = renderToStaticMarkup(<Panel className="p-6">Content</Panel>);
    // Then
    expect(html).toContain('Content');
    expect(html).toContain('border-gray-20 bg-gray-5');
    expect(html).toContain('p-6');
  });

  it('should render the highlighted variant', () => {
    // When
    const html = renderToStaticMarkup(<Panel variant="highlighted">Content</Panel>);
    // Then
    expect(html).toContain('border-primary/50 bg-primary/10');
  });
});
