import React from 'react';

// The firm's identity is the official CA India logo followed by the firm name.
// /ca-india-logo.svg is the Institute's own artwork in its published colours on its white
// background — it is never recoloured, cropped, rotated or stretched, and on dark surfaces
// it sits on a white tile so that background is preserved.
const CA_LOGO = '/ca-india-logo.svg';
const CA_RATIO = 301 / 224;

const SIZES = {
  sm: { h: 38, logo: 'h-[38px]', name: 'text-[15px]',                 sub: 'text-[8.5px] tracking-[0.2em]',                    rule: 'h-7',  gap: 'gap-2.5' },
  md: { h: 46, logo: 'h-10 sm:h-[46px]', name: 'text-[16px] sm:text-[19px]', sub: 'text-[8.5px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em]', rule: 'h-8 sm:h-9', gap: 'gap-2.5 sm:gap-3.5' },
  lg: { h: 72, logo: 'h-[52px] sm:h-[72px]', name: 'text-[21px] sm:text-[30px]', sub: 'text-[10px] sm:text-[13px] tracking-[0.22em] sm:tracking-[0.26em]', rule: 'h-10 sm:h-14', gap: 'gap-3.5 sm:gap-5' },
};

/** The CA India logo on its own. `tile` puts it on a white rounded square (hero card, portrait panel, dark bands). */
export const LogoMark = ({ className = 'h-10 w-10', tile = false, title }) => {
  const img = (
    <img
      src={CA_LOGO}
      alt={title || ''}
      aria-hidden={title ? undefined : true}
      width="301"
      height="224"
      decoding="async"
      className={tile ? 'h-auto w-[86%] object-contain' : `${className} object-contain`}
    />
  );
  if (!tile) return img;
  return (
    <span className={`${className} inline-flex flex-shrink-0 items-center justify-center rounded-[22%] border border-line bg-white`}>
      {img}
    </span>
  );
};

/**
 * Full lock-up: CA India logo · firm name.
 * @param {'dark'|'light'} tone  dark = for light backgrounds, light = white wordmark for dark backgrounds
 * @param {'sm'|'md'|'lg'} size
 */
const Logo = ({ tone = 'dark', size = 'md', compact = false, className = '' }) => {
  const s = SIZES[compact ? 'sm' : size];
  const light = tone === 'light';
  const mark = (
    <img
      src={CA_LOGO}
      alt="CA India"
      width={Math.round(s.h * CA_RATIO)}
      height={s.h}
      decoding="async"
      className={`block w-auto flex-shrink-0 ${s.logo}`}
    />
  );
  return (
    <span className={`inline-flex items-center ${s.gap} ${className}`}>
      {light ? <span className="flex-shrink-0 overflow-hidden rounded-xl bg-white p-1.5">{mark}</span> : mark}
      <span className={`w-px flex-shrink-0 ${s.rule} ${light ? 'bg-white/25' : 'bg-navy-200'}`} aria-hidden="true" />
      <span className="flex flex-col whitespace-nowrap text-left">
        <span className={`font-display font-extrabold leading-none tracking-[-0.015em] ${s.name} ${light ? 'text-white' : 'text-navy-800'}`}>
          Sakshi Yadav <span className={light ? 'text-brand-300' : 'text-brand-500'}>&amp; Co.</span>
        </span>
        <span className={`mt-[0.55em] font-bold uppercase leading-none ${s.sub} ${light ? 'text-white/65' : 'text-muted'}`}>
          Chartered Accountants
        </span>
      </span>
    </span>
  );
};

export default Logo;
