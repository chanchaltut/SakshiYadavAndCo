import React from 'react';

// AIO Tax Solutions identity: the hexagon bar-chart mark (same artwork as /aio-mark.svg),
// followed by the wordmark — "AIO" set over a letter-spaced "TAX SOLUTIONS", centred on each
// other exactly as in the master logo. The mark uses currentColor so it can be navy on light
// surfaces and white on dark ones.
const MARK_PATH =
  'M125 0 186.22 36.12 162.22 56.96 125 35 30 91.05 30 207.7 49 218.91 49 156 87 128.6 87 241.33 106 252.54 106 175 144 141.99 144 252.54 163 241.33 163 125.49 201 92.48 201 218.91 220 207.7 220 75.98 233.66 64.06 250 73.75 250 225 125 298.75 0 225 0 73.75ZM106 121.3 213.46 27.96 197.5 12 250 12 250 64.5 233.9 48.4 106 159.5Z';

// Font size of the lock-up = height of the mark; everything inside is sized in em from it
const SIZES = {
  sm: 'text-[36px]',
  md: 'text-[40px] sm:text-[48px]',
  lg: 'text-[64px] sm:text-[92px]',
};

/** The hexagon mark on its own. `tile` puts it on a white rounded square (dark cards, portrait panel). */
export const LogoMark = ({ className = 'h-10 w-10', tile = false, title }) => {
  const svg = (
    <svg
      viewBox="0 0 250 298.75"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={tile ? 'h-[66%] w-auto text-brand-500' : `${className} text-brand-500`}
    >
      <path fill="currentColor" d={MARK_PATH} />
    </svg>
  );
  if (!tile) return svg;
  return (
    <span className={`${className} inline-flex flex-shrink-0 items-center justify-center rounded-[22%] border border-line bg-white`}>
      {svg}
    </span>
  );
};

/**
 * Full lock-up: mark · AIO / TAX SOLUTIONS.
 * @param {'dark'|'light'} tone  dark = navy for light backgrounds, light = white for dark backgrounds
 * @param {'sm'|'md'|'lg'} size
 */
const Logo = ({ tone = 'dark', size = 'md', compact = false, className = '' }) => {
  const light = tone === 'light';
  return (
    <span
      className={`inline-flex items-center gap-[0.25em] leading-none ${SIZES[compact ? 'sm' : size]} ${
        light ? 'text-white' : 'text-brand-500'
      } ${className}`}
    >
      <svg viewBox="0 0 250 298.75" aria-hidden="true" className="block h-[1em] w-auto flex-shrink-0">
        <path fill="currentColor" d={MARK_PATH} />
      </svg>
      <span className="flex flex-col items-center whitespace-nowrap font-logo font-bold">
        <span className="block text-[0.833em] leading-[0.74] tracking-[-0.01em]">AIO</span>
        <span
          className={`mr-[-0.32em] mt-[0.7em] block text-[0.1875em] leading-[0.74] tracking-[0.32em] ${
            light ? 'text-white/85' : ''
          }`}
        >
          TAX SOLUTIONS
        </span>
      </span>
    </span>
  );
};

export default Logo;
