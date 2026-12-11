import type { ReactNode, MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { isExternalUrl } from '@/lib/links';
import { Icon, type IconName } from './Icon';

/**
 * Buttons from buttons.md (Primary / White / Dark / Outline, default + hover) plus the hero "pill with icon circle"
 * buttons (white pill + navy circle, outline-on-dark pill + glass circle).
 */
export type ButtonVariant = 'primary' | 'white' | 'dark' | 'outline' | 'outline-dark';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-ds-blue text-white hover:bg-ds-blueHover hover:shadow-ds-md',
  white: 'bg-white text-ds-navy hover:bg-ds-muted hover:shadow-ds-md',
  dark: 'bg-ds-navy text-white hover:bg-ds-navy2 hover:shadow-ds-md',
  outline: 'border border-ds-line text-ds-navy hover:border-ds-blue hover:bg-ds-canvas hover:shadow-ds-md',
  'outline-dark': 'border border-white text-white hover:bg-white/10',
};

/** The small circle that holds the arrow inside a pill (navy on white pills, glass on dark ones). */
const CIRCLE: Record<ButtonVariant, string> = {
  primary: 'bg-white/20 text-white',
  white: 'bg-ds-navy text-white',
  dark: 'bg-white text-ds-navy',
  outline: 'bg-ds-navy text-white',
  'outline-dark': 'bg-white/10 text-white',
};

interface Props {
  children: ReactNode;
  variant?: ButtonVariant;
  /** Link target. Absolute URLs, mailto: and tel: open as plain anchors; "#id" scrolls to the section. */
  href?: string;
  /** Arrow inside a circle on the right (hero / card buttons). */
  circleIcon?: IconName;
  /** Plain arrow after the label (buttons.md). */
  icon?: IconName;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: 'button' | 'submit';
  disabled?: boolean;
  'aria-label'?: string;
}

const SIZE = {
  // 44px high card buttons ("Learn more", "Explore our products" in cards)
  sm: 'min-h-11 gap-3 text-sm',
  // 47–50px (buttons.md, hero secondary)
  md: 'min-h-[47px] gap-2.5 text-[15px]',
  // 52px (home hero primary)
  lg: 'min-h-[52px] gap-2.5 text-[15px]',
};

export function Button({
  children,
  variant = 'primary',
  href,
  circleIcon,
  icon,
  size = 'md',
  className,
  onClick,
  type = 'button',
  disabled,
  ...aria
}: Props) {
  const pad = circleIcon
    ? size === 'lg'
      ? 'py-3 pl-6 pr-3'
      : size === 'sm'
        ? 'py-2 pl-5 pr-2'
        : 'py-2.5 pl-5 pr-2.5'
    : 'px-[26px] py-3.5';
  const cls = cn(
    'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-semibold transition-[background-color,box-shadow,border-color] duration-200 disabled:opacity-60',
    SIZE[size],
    pad,
    VARIANT[variant],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} strokeWidth={1.4} />}
      {circleIcon && (
        <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full', CIRCLE[variant])}>
          <Icon name={circleIcon} size={14} strokeWidth={1.7} />
        </span>
      )}
    </>
  );
  if (href) {
    if (href.startsWith('#')) {
      return (
        <a
          href={href}
          className={cls}
          onClick={(e) => {
            onClick?.(e);
            const el = document.getElementById(href.slice(1));
            if (el) {
              e.preventDefault();
              el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
              history.replaceState(null, '', href);
            }
          }}
          {...aria}
        >
          {content}
        </a>
      );
    }
    if (isExternalUrl(href) || /^(mailto|tel):/i.test(href))
      return (
        <a
          href={href}
          className={cls}
          onClick={onClick}
          {...aria}
          {...(isExternalUrl(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
        </a>
      );
    return (
      <Link to={href} className={cls} onClick={onClick} {...aria}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} {...aria}>
      {content}
    </button>
  );
}

/** Text link with a small navy circle arrow ("Still have a question? Contact us", "Learn more" on dark cards). */
export function ArrowLink({
  href,
  children,
  tone = 'dark',
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const cls = cn(
    'group inline-flex min-h-6 items-center gap-2 text-sm font-semibold',
    tone === 'dark' ? 'text-ds-navy' : 'text-white',
    className,
  );
  const inner = (
    <>
      <span className="underline-offset-4 group-hover:underline">{children}</span>
      <span
        className={cn(
          'flex size-6 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5',
          tone === 'dark' ? 'bg-ds-navy text-white' : 'bg-white/15 text-white',
        )}
      >
        <Icon name="arrow-right" size={12} strokeWidth={1.7} />
      </span>
    </>
  );
  return isExternalUrl(href) ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link to={href} className={cls}>
      {inner}
    </Link>
  );
}
