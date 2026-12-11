import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Phone mock-up from the journey steps (products-*.md, our-focus.md): 212×416 gradient bezel, 208×412 black body,
 * 196×400 #F4F6FB screen (radius 32) with a 9:41 status bar and dynamic island, three side buttons. Content is the
 * screen body. Purely illustrative (aria-hidden): the step text next to it carries the meaning.
 */
export function Phone({ children, className, screenClass }: { children: ReactNode; className?: string; screenClass?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'relative h-[416px] w-[212px] shrink-0 rounded-[40px] bg-gradient-to-b from-[#3A404B] to-[#0B0D12] p-0.5 shadow-ds-phone',
        className,
      )}
    >
      <span className="absolute -left-[3px] top-[96px] h-8 w-[3px] rounded-l bg-ds-graphite" />
      <span className="absolute -left-[3px] top-[140px] h-12 w-[3px] rounded-l bg-ds-graphite" />
      <span className="absolute -right-[3px] top-[120px] h-14 w-[3px] rounded-r bg-ds-graphite" />
      <div className="size-full rounded-[38px] bg-[#07080B] p-1.5">
        <div className={cn('relative flex size-full flex-col overflow-hidden rounded-[32px] bg-[#F4F6FB] px-4 pt-3 font-ui', screenClass)}>
          <div className="flex h-[22px] items-center justify-between">
            <span className="text-[11px] font-medium text-ds-navy">9:41</span>
            <span className="absolute left-1/2 top-2.5 h-[22px] w-[68px] -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-3 rounded-[2px] bg-ds-navy/80" />
              <span className="flex h-2.5 w-5 items-center rounded-[3px] border border-ds-navy/70 p-px">
                <span className="h-full w-3 rounded-[2px] bg-ds-navy" />
              </span>
            </span>
          </div>
          <div className="mt-4 flex flex-1 flex-col gap-3 font-sans">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** The 315×340 gradient stage the phones sit in (cropped at the bottom like the frames). */
export function PhoneStage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn('relative flex h-[340px] w-full justify-center overflow-hidden rounded-ds-xl pt-8', className)}
      style={{ background: 'linear-gradient(160deg, #E9EEFB 0%, #DCE4F7 55%, #CFD9F3 100%)' }}
    >
      {children}
    </div>
  );
}

/** Small key/value row used inside the mock screens. */
export function MockRow({
  label,
  value,
  valueClass,
  className,
}: {
  label: ReactNode;
  value: ReactNode;
  valueClass?: string;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center justify-between gap-2 text-[11px]', className)}>
      <span className="text-ds-dim">{label}</span>
      <span className={cn('font-semibold text-ds-navy', valueClass)}>{value}</span>
    </div>
  );
}
