import { renderToStaticMarkup } from 'react-dom/server';

import { ActiveStatusTitle } from './active-status-title';

describe('active-status-title', () => {
  it('should render the title with a green status dot', () => {
    // When
    const html = renderToStaticMarkup(<ActiveStatusTitle title="Running" />);
    // Then
    expect(html).toContain('text-green');
    expect(html).toContain('Running');
  });

  it('should render the trailing content after the title', () => {
    // When
    const html = renderToStaticMarkup(<ActiveStatusTitle title="Running" trailing={<span>after</span>} />);
    // Then
    expect(html.indexOf('after')).toBeGreaterThan(html.indexOf('Running'));
  });
});
