import fs from 'fs';
import path from 'path';

describe('app shell responsive styles', () => {
  it('includes a mobile-safe app shell and narrow-screen overrides', () => {
    const css = fs.readFileSync(path.join(__dirname, 'App.css'), 'utf8');

    expect(css).toContain('.app-shell');
    expect(css).toContain('@media (max-width: 430px)');
  });
});
