import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from '@/components/ds/Icon';
import { MockRow, Phone, PhoneStage } from '@/components/ds/Phone';

/**
 * Illustrations for the products page (products-bus-fare.md / products-money-transfer.md): the small UI mock in each
 * bento card and the phone screen under each journey step. They are decorative (the card / step text carries the
 * meaning), so they live in code, keyed by product and position, while all real copy stays in the CMS.
 */
export type ProductKind = 'bus' | 'money';

/** Dark inner panel used by most bento mocks (#0D1426 + hairline). */
function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('rounded-ds-sm border border-white/10 bg-[#0D1426] text-white', className)}>{children}</div>;
}

/** Light receipt card (bento 03/04 bus, 04 money). */
function LightCard({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[220px] flex-col gap-3 rounded-t-ds-sm bg-ds-tint px-5 pb-5 pt-4 text-ds-navy shadow-ds-md">
      {children}
    </div>
  );
}

const Rule = () => <span className="block h-px bg-[#C9D0DD]" />;

function TransitCard() {
  return (
    <div
      className="relative flex h-[118px] w-full max-w-[188px] shrink-0 flex-col justify-between overflow-hidden rounded-xl p-3.5 shadow-ds-md"
      style={{ background: 'linear-gradient(135deg, #3B6CF6 0%, #6A4CE0 100%)' }}
    >
      <span className="absolute -right-6 -top-8 size-28 rounded-full bg-white/15" />
      <span className="text-[8px] font-semibold tracking-[0.18em] text-white/90">TRANSIT</span>
      <span className="h-5 w-7 rounded-[4px] bg-gradient-to-br from-[#F2D58A] to-[#C9A24A]" />
      <span className="flex items-end justify-between">
        <span className="font-mono text-[8px] text-white/90">•••• 0042</span>
        <span className="text-[10px] font-semibold text-white">Maouaj</span>
      </span>
    </div>
  );
}

const BUS_BENTO: ReactNode[] = [
  // 01 Passenger cards and balances
  <div key="1" className="flex flex-col gap-4 sm:flex-row sm:items-center">
    <TransitCard />
    <Panel className="flex flex-1 flex-col gap-3 p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold">Card •••• 0042</span>
        <span className="flex items-center gap-1.5 text-[11px] text-ds-mint">
          <span className="size-1.5 rounded-full bg-ds-mint" />
          Linked
        </span>
      </div>
      <div>
        <p className="text-[11px] text-white/60">Available balance</p>
        <p className="tabular-nums text-[26px] font-medium leading-tight">320.00</p>
      </div>
      <ul className="flex flex-col gap-1.5 border-t border-white/10 pt-3 text-xs">
        {[
          ['Route tap', '−30.00', ''],
          ['Top-up', '+50.00', 'text-ds-mint'],
          ['Route tap', '−30.00', ''],
        ].map(([l, v, c], i) => (
          <li key={i} className="flex justify-between text-white/75">
            <span>{l}</span>
            <span className={cn('tabular-nums', c || 'text-white')}>{v}</span>
          </li>
        ))}
      </ul>
    </Panel>
  </div>,
  // 02 Fare payments: the reader screen
  <Panel key="2" className="mx-auto flex w-full max-w-[260px] flex-col items-center gap-2 px-5 py-5 text-center">
    <p className="flex w-full justify-between font-mono text-[9px] text-white/60">
      <span>08:42</span>
      <span>Route 12</span>
    </p>
    <span className="mt-1 flex size-11 items-center justify-center rounded-full bg-ds-mint text-ds-navy">
      <Icon name="check" size={20} strokeWidth={2.2} />
    </span>
    <p className="text-[13px] font-semibold">Accepted</p>
    <p className="tabular-nums text-xl font-medium">−30.00</p>
    <p className="text-[10px] text-white/60">Balance 290.00</p>
  </Panel>,
  // 03 Balance top-ups: receipt
  <LightCard key="3">
    <p className="flex items-center justify-between">
      <span className="text-[11px] font-semibold">Top-up receipt</span>
      <span className="text-[10px] text-ds-label">#0042</span>
    </p>
    <Rule />
    <MockRow label="Previous" value="270.00" valueClass="font-normal" className="[&>span:first-child]:text-ds-body" />
    <MockRow label="Added" value="+50.00" valueClass="font-normal text-ds-green" className="[&>span:first-child]:text-ds-body" />
    <Rule />
    <p className="flex items-center justify-between">
      <span className="text-[11px] font-semibold">New balance</span>
      <span className="text-lg font-semibold">320.00</span>
    </p>
  </LightCard>,
  // 04 Passenger information: history
  <LightCard key="4">
    <p className="text-xs font-semibold">History</p>
    {[
      ['Route 12', '−30.00', 'text-ds-navy'],
      ['Top-up', '+50.00', 'text-ds-green'],
      ['Route 4A', '−30.00', 'text-ds-navy'],
    ].map(([l, v, c], i) => (
      <p key={i} className="flex items-center justify-between border-t border-[#DDE3EE] pt-2 text-[11px]">
        <span className="text-ds-body">{l}</span>
        <span className={c}>{v}</span>
      </p>
    ))}
  </LightCard>,
  // 05 Operator tools: daily table
  <Panel key="5" className="overflow-x-auto p-4">
    <p className="mb-3 flex items-center justify-between text-xs">
      <span className="font-semibold">Today · by route</span>
      <span className="text-[10px] text-ds-mint">Reconciled</span>
    </p>
    <table className="w-full min-w-[260px] text-left text-[11px]">
      <thead className="text-[10px] text-white/55">
        <tr>
          <th className="pb-1.5 font-normal">Route</th>
          <th className="pb-1.5 font-normal">Vehicle</th>
          <th className="pb-1.5 text-right font-normal">Taps</th>
          <th className="pb-1.5 text-right font-normal">Fares</th>
        </tr>
      </thead>
      <tbody className="tabular-nums text-white/90">
        {[
          ['12', 'BUS-07', '418', '12,540'],
          ['4A', 'BUS-02', '296', '8,880'],
          ['21', 'BUS-11', '351', '10,530'],
          ['9', 'BUS-05', '187', '5,610'],
        ].map((r) => (
          <tr key={r[0]} className="border-t border-white/10">
            <td className="py-1.5">{r[0]}</td>
            <td className="py-1.5">{r[1]}</td>
            <td className="py-1.5 text-right">{r[2]}</td>
            <td className="py-1.5 text-right">{r[3]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Panel>,
];

const Avatar = ({ initials, bg, size = 32 }: { initials: string; bg: string; size?: number }) => (
  <span
    className="flex shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
    style={{ background: bg, width: size, height: size }}
  >
    {initials}
  </span>
);
const GRADIENT = 'linear-gradient(135deg, #3B6CF6 0%, #6A4CE0 100%)';

const MONEY_BENTO: ReactNode[] = [
  // 01 User accounts: profile
  <Panel key="1" className="overflow-hidden">
    <div className="flex items-center gap-3 border-b border-white/10 p-4">
      <Avatar initials="SM" bg={GRADIENT} size={44} />
      <div className="flex-1">
        <p className="text-sm font-semibold">Sara Malik</p>
        <p className="flex items-center gap-1.5 text-[11px] text-ds-mint">
          Account verified <span className="size-1.5 rounded-full bg-ds-mint" />
        </p>
      </div>
      <span className="rounded-md border border-white/15 px-2.5 py-1 text-[11px] text-white/80">Edit details</span>
    </div>
    <div className="grid sm:grid-cols-3">
      {[
        ['Phone', '+•• ••• •• 4471'],
        ['Email', 's•••@mail.com'],
        ['Security', 'PIN on'],
      ].map(([l, v], i) => (
        <div key={l} className={cn('flex flex-col gap-1 px-5 py-3', i < 2 && 'border-white/10 max-sm:border-b sm:border-r')}>
          <span className="text-[11px] text-white/55">{l}</span>
          <span className="text-[13px]">{v}</span>
        </div>
      ))}
    </div>
  </Panel>,
  // 02 Recipient details: form
  <Panel key="2" className="flex flex-col gap-3 p-4">
    <p className="text-xs font-semibold">New recipient</p>
    {[
      ['Full name', 'Omar Haddad'],
      ['Phone or account', '•••• 2231'],
    ].map(([l, v]) => (
      <div key={l} className="flex flex-col gap-1">
        <span className="text-[10px] text-white/55">{l}</span>
        <span className="flex h-9 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs">{v}</span>
      </div>
    ))}
    <div className="flex items-center gap-2">
      <span className="mr-1 text-[10px] text-white/55">Saved</span>
      <Avatar initials="AK" bg="#6A4CE0" />
      <Avatar initials="JR" bg="#1F8F66" />
      <Avatar initials="LN" bg="#2A3550" />
    </div>
  </Panel>,
  // 03 Transfer amount entry: amount + keypad
  <div key="3" className="flex flex-col gap-3">
    <div>
      <p className="text-[11px] text-white/55">You send</p>
      <p className="flex items-center tabular-nums text-[40px] font-medium leading-none">
        250<span className="text-white/40">.00</span>
        <span className="ml-1 h-8 w-0.5 bg-ds-sky/50" />
      </p>
    </div>
    <div className="grid grid-cols-3 gap-2">
      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((k) => (
        <span key={k} className="flex h-[39px] items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-sm">
          {k}
        </span>
      ))}
    </div>
  </div>,
  // 04 Review of details and charges
  <LightCard key="4">
    <p className="flex items-center justify-between">
      <span className="text-[11px] font-semibold">Review transfer</span>
      <span className="text-[10px] text-ds-label">To Omar H.</span>
    </p>
    <Rule />
    <MockRow label="Amount" value="250.00" valueClass="font-normal" className="[&>span:first-child]:text-ds-body" />
    <MockRow label="Charges" value="2.50" valueClass="font-normal" className="[&>span:first-child]:text-ds-body" />
    <Rule />
    <p className="flex items-center justify-between">
      <span className="text-[11px] font-semibold">Total</span>
      <span className="text-lg font-semibold">252.50</span>
    </p>
  </LightCard>,
  // 05 Confirmation, status and history
  <Panel key="5" className="flex flex-col gap-4 p-5">
    <p className="flex items-center justify-between">
      <span className="text-xs font-semibold">250.00 to Omar H.</span>
      <span className="text-[10px] text-ds-mint">On its way</span>
    </p>
    <ol className="flex flex-col gap-3">
      {[
        ['Submitted', '10:02', true],
        ['Processing', '10:02', true],
        ['Delivered', '—', false],
      ].map(([l, t, done]) => (
        <li key={l as string} className="flex items-center gap-3 text-xs">
          {done ? (
            <span className="flex size-5 items-center justify-center rounded-full bg-ds-mint text-ds-navy">
              <Icon name="check" size={12} strokeWidth={2.4} />
            </span>
          ) : (
            <span className="flex size-5 items-center justify-center rounded-full border border-ds-sky">
              <span className="size-1.5 rounded-full bg-ds-sky/50" />
            </span>
          )}
          <span className="flex-1">{l}</span>
          <span className="tabular-nums text-[11px] text-white/60">{t}</span>
        </li>
      ))}
    </ol>
  </Panel>,
];

export const bentoMock = (kind: ProductKind, i: number): ReactNode => (kind === 'bus' ? BUS_BENTO : MONEY_BENTO)[i] ?? null;

/* ---------- Journey phone screens ---------- */

const Title = ({ children }: { children: ReactNode }) => <p className="text-sm font-semibold text-ds-navy">{children}</p>;
const PhoneButton = ({ children, tone = 'blue' }: { children: ReactNode; tone?: 'blue' | 'navy' }) => (
  <span
    className={cn(
      'mt-auto mb-3 flex h-[43px] shrink-0 items-center justify-center rounded-2xl text-[13px] font-semibold text-white',
      tone === 'blue' ? 'bg-ds-blue shadow-ds-sm' : 'bg-ds-navy',
    )}
  >
    {children}
  </span>
);
const WhiteList = ({ rows }: { rows: [ReactNode, ReactNode, string?][] }) => (
  <div className="rounded-2xl bg-white">
    {rows.map(([l, v, c], i) => (
      <p
        key={i}
        className={cn('flex items-center justify-between px-3 py-2.5 text-[11px]', i < rows.length - 1 && 'border-b border-ds-tint')}
      >
        <span className="text-ds-dim">{l}</span>
        <span className={cn('font-semibold text-ds-navy', c)}>{v}</span>
      </p>
    ))}
  </div>
);
const Keypad = () => (
  <div className="grid grid-cols-3 gap-1">
    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => (
      <span key={k} className="flex h-[26px] items-center justify-center rounded-lg bg-white text-[13px] font-semibold text-ds-navy">
        {k}
      </span>
    ))}
  </div>
);

const BUS_SCREENS: ReactNode[] = [
  <>
    <Title>Top up</Title>
    <div className="scale-[0.87] origin-top-left">
      <TransitCard />
    </div>
    <div className="-mt-3 rounded-2xl bg-white px-3 py-2.5">
      <p className="text-[10px] text-ds-dim">Amount</p>
      <p className="tabular-nums text-xl font-semibold text-ds-navy">50.00</p>
    </div>
    <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold">
      <span className="rounded-xl bg-white py-1.5 text-ds-navy">20</span>
      <span className="rounded-xl bg-ds-navy py-1.5 text-white">50</span>
      <span className="rounded-xl bg-white py-1.5 text-ds-navy">100</span>
    </div>
    <PhoneButton>Add balance</PhoneButton>
  </>,
  null, // step 2 is a photo, not a phone
  <>
    <div className="mt-2 flex flex-col items-center gap-1 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-ds-mint text-white shadow-ds-sm">
        <Icon name="check" size={28} strokeWidth={2.4} />
      </span>
      <p className="mt-2 text-[17px] font-semibold text-ds-navy">Fare accepted</p>
      <p className="text-[11px] text-ds-label">Payment recorded</p>
    </div>
    <WhiteList
      rows={[
        ['Fare', '−30.00'],
        ['Route', '12'],
        ['Balance', '290.00'],
      ]}
    />
    <PhoneButton tone="navy">Done</PhoneButton>
  </>,
  <>
    <Title>History</Title>
    <div className="flex flex-col gap-1 rounded-2xl p-3.5 text-white shadow-ds-sm" style={{ background: GRADIENT }}>
      <span className="text-[10px] text-white/85">Remaining balance</span>
      <span className="tabular-nums text-xl font-semibold">320.00</span>
    </div>
    <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ds-label">Recent fares</p>
    <div className="rounded-2xl bg-white">
      {[
        ['Top-up', '+50.00', 'bg-ds-mint/15 text-ds-green', 'plus'],
        ['Route 12', '−30.00', 'bg-ds-blue/10 text-ds-blueText', 'bus'],
        ['Top-up', '+50.00', 'bg-ds-mint/15 text-ds-green', 'plus'],
      ].map(([l, v, c, icon], i) => (
        <p key={i} className={cn('flex items-center gap-2.5 px-3 py-2.5', i < 2 && 'border-b border-ds-tint')}>
          <span className={cn('flex size-8 items-center justify-center rounded-full', c)}>
            <Icon name={icon as 'plus' | 'bus'} size={14} />
          </span>
          <span className="flex-1 text-[11px] font-semibold text-ds-navy">{l}</span>
          <span className="text-[11px] text-ds-navy">{v}</span>
        </p>
      ))}
    </div>
  </>,
];

const MONEY_SCREENS: ReactNode[] = [
  <>
    <Title>Send money</Title>
    <span className="rounded-xl bg-white px-3 py-2 text-[11px] text-ds-label">Name or number</span>
    <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ds-label">Recent</p>
    <div className="rounded-2xl bg-white">
      {[
        ['AK', '#6A4CE0', 'Amira K.'],
        ['JR', '#1F8F66', 'Jamal R.'],
        ['LN', '#2A3550', 'Lina N.'],
      ].map(([a, bg, n], i) => (
        <p key={a} className={cn('flex items-center gap-2.5 px-3 py-2', i < 2 && 'border-b border-ds-tint')}>
          <Avatar initials={a} bg={bg} size={28} />
          <span className="text-[11px] font-semibold text-ds-navy">{n}</span>
        </p>
      ))}
    </div>
    <p className="text-xs font-semibold text-ds-blueText">+ New recipient</p>
  </>,
  <>
    <Title>Amount</Title>
    <p className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-1.5">
      <Avatar initials="OH" bg={GRADIENT} size={24} />
      <span className="text-[11px] text-ds-label">To</span>
      <span className="text-[11px] font-semibold text-ds-navy">Omar Haddad</span>
    </p>
    <div className="text-center">
      <p className="tabular-nums text-[30px] font-semibold leading-tight text-ds-navy">
        250<span className="text-[#C2CADB]">.00</span>
      </p>
      <p className="text-[10px] text-ds-label">Balance 1,200.00</p>
    </div>
    <Keypad />
    <PhoneButton>Continue</PhoneButton>
  </>,
  <>
    <Title>Review</Title>
    <p className="flex items-center gap-2.5 rounded-2xl bg-white p-2.5">
      <Avatar initials="OH" bg={GRADIENT} size={32} />
      <span className="flex flex-col">
        <span className="text-[11px] text-ds-label">Sending to</span>
        <span className="text-xs font-semibold text-ds-navy">Omar Haddad</span>
      </span>
    </p>
    <WhiteList
      rows={[
        ['Amount', '250.00'],
        ['Charges', '2.50'],
        ['Total', '252.50'],
      ]}
    />
    <p className="text-[10px] leading-snug text-ds-label">Check the details and charges before you confirm.</p>
    <PhoneButton>Continue</PhoneButton>
  </>,
  <>
    <div className="mt-4 flex flex-col items-center gap-1 text-center">
      <span className="flex size-14 items-center justify-center rounded-full text-white shadow-ds-sm" style={{ background: GRADIENT }}>
        <Icon name="send" size={22} />
      </span>
      <p className="mt-3 text-[15px] font-semibold text-ds-navy">Send 252.50 to Omar?</p>
      <p className="text-[11px] text-ds-label">Enter your PIN to confirm</p>
    </div>
    <div className="mt-2 flex justify-center gap-3">
      {[1, 2, 3, 4].map((d) => (
        <span key={d} className={cn('size-3 rounded-full', d < 4 ? 'bg-ds-navy' : 'border border-ds-rule bg-white')} />
      ))}
    </div>
    <PhoneButton>Confirm transfer</PhoneButton>
  </>,
  <>
    <Title>Transfer status</Title>
    <div className="rounded-2xl bg-white p-3">
      <p className="text-[10px] text-ds-label">To Omar Haddad</p>
      <p className="flex items-center justify-between">
        <span className="tabular-nums text-xl font-semibold text-ds-navy">250.00</span>
        <span className="whitespace-nowrap rounded-full bg-ds-tintBlue px-2 py-0.5 text-[10px] font-semibold text-ds-blueText">
          On its way
        </span>
      </p>
    </div>
    <ol className="flex flex-col gap-2.5 rounded-2xl bg-white p-3">
      {[
        ['Submitted', true],
        ['Processing', true],
        ['Delivered', false],
      ].map(([l, done]) => (
        <li key={l as string} className="flex items-center gap-2 text-[11px] text-ds-navy">
          <span
            className={cn('flex size-4 items-center justify-center rounded-full', done ? 'bg-ds-mint text-white' : 'border border-ds-sky')}
          >
            {done && <Icon name="check" size={10} strokeWidth={2.6} />}
          </span>
          {l}
        </li>
      ))}
    </ol>
    <PhoneButton tone="navy">View history</PhoneButton>
  </>,
];

/** The visual under a journey step: a phone in the gradient stage, or (bus step 2) the tap-at-the-reader photo. */
export function journeyVisual(kind: ProductKind, i: number): ReactNode {
  if (kind === 'bus' && i === 1) {
    return (
      <PhoneStage className="p-2 !pt-2">
        <div className="relative size-full overflow-hidden rounded-[18px]">
          <img
            src="/design/tap-card-v2.webp"
            alt=""
            width={600}
            height={400}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-black/45 px-3 py-1.5 text-[11px] font-semibold text-white">
            Tap at the reader
          </span>
        </div>
      </PhoneStage>
    );
  }
  const screen = (kind === 'bus' ? BUS_SCREENS : MONEY_SCREENS)[i];
  if (!screen) return null;
  return (
    <PhoneStage>
      {/* Five narrow columns between 1024 and 1280: shrink the phone so the bezel is not cut off at the sides. */}
      <Phone className="origin-top lg:max-xl:scale-[0.8]">{screen}</Phone>
    </PhoneStage>
  );
}
