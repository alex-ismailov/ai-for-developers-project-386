import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import HomePage from '../../../app/[locale]/page';

describe('smoke', () => {
  it('renders home page with Button', () => {
    const html = renderToString(<HomePage />);
    expect(html).toContain('Calendar');
  });
});
