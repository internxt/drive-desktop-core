import { renderToStaticMarkup } from 'react-dom/server';

import { IconHeader } from './icon-header';

describe('icon-header', () => {
  it('should render the icon, the title and the description', () => {
    // When
    const html = renderToStaticMarkup(
      <IconHeader icon={<svg data-testid="icon" />} title="Title">
        Description
      </IconHeader>,
    );
    // Then
    expect(html).toContain('data-testid="icon"');
    expect(html).toContain('<h1 class="text-xl font-semibold text-gray-100">Title</h1>');
    expect(html).toContain('Description');
  });
});
