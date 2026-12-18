import Icon from './Icon';
import { cn } from '../lib/utils';

/* ---------- layout grids ---------- */
export const GRID_CARDS = 'grid grid-cols-[repeat(4,1fr)] gap-5 laptop:grid-cols-[repeat(2,1fr)] mobile:grid-cols-[1fr]';
export const GRID_2 = 'grid grid-cols-[1.6fr_1fr] gap-5 laptop:grid-cols-[1fr]';
export const GRID_HALF = 'grid grid-cols-[1fr_1fr] gap-5 laptop:grid-cols-[1fr]';

/* ---------- cards ---------- */
export function Card({ soft, className, children }) {
  return (
    <div
      className={cn(
        'rounded-[14px] border border-line p-5 shadow-card transition-[box-shadow,transform] duration-200 hover:shadow-card-hover',
        soft ? 'bg-soft' : 'bg-card',
        className
      )}
    >
      {children}
    </div>
  );
}

export const CARD_HEAD = 'mb-4 flex flex-wrap items-center justify-between gap-3';
export const CARD_TITLE = 'text-[15px] font-bold';

export function CardHead({ title, sub, children }) {
  return (
    <div className={CARD_HEAD}>
      <div>
        <h3 className={CARD_TITLE}>{title}</h3>
        {sub != null && <p className="mt-0.5 text-[12px] text-txt-2">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

/* ---------- badges ---------- */
const BADGE = {
  red: 'bg-crit-bg text-crit',
  orange: 'bg-warn-bg text-warn-txt',
  green: 'bg-ok-bg text-ok',
  blue: 'bg-info-bg text-info',
  gray: 'bg-muted text-txt-2'
};
export function Badge({ color = 'gray', children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[20px] px-[11px] py-[3.5px] text-[11.5px] font-bold before:size-1.5 before:rounded-full before:bg-current',
        BADGE[color]
      )}
    >
      {children}
    </span>
  );
}

/* ---------- buttons ---------- */
const BTN_VARIANT = {
  primary: 'border-transparent bg-blue text-white shadow-[0_8px_18px_-8px_rgba(22,119,242,.7)] hover:bg-blue-d',
  outline: 'border-line bg-white text-txt hover:border-blue hover:bg-blue-l hover:text-blue',
  ghost: 'border-transparent text-txt-2 hover:bg-bg hover:text-txt',
  danger: 'border-transparent bg-crit text-white shadow-[0_8px_18px_-8px_rgba(226,59,59,.6)] hover:bg-[#C62F2F]'
};
const BTN_SIZE = {
  md: 'rounded-[11px] px-[18px] py-2.5 text-[13.5px]',
  sm: 'rounded-[9px] px-3 py-[7px] text-[12.5px]',
  block: 'w-full rounded-[11px] p-3 text-[13.5px]'
};
export function Button({ variant = 'primary', size = 'md', icon, type = 'button', className, children, ...rest }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 border-[1.5px] font-semibold whitespace-nowrap transition-all duration-180 active:scale-97',
        BTN_VARIANT[variant],
        BTN_SIZE[size],
        className
      )}
      {...rest}
    >
      {icon && <Icon name={icon} className="size-4" />}
      {children}
    </button>
  );
}

const ICON_BTN_TONE = {
  default: 'text-txt-2 hover:bg-blue-l hover:text-blue',
  sidebar: 'text-[#8FA2BE] hover:bg-[rgba(226,59,59,.18)] hover:text-[#FF7A7A]',
  edit: 'text-txt-2 hover:bg-info-bg hover:text-blue',
  del: 'text-txt-2 hover:bg-crit-bg hover:text-crit'
};
export function IconButton({ tone = 'default', small, className = 'inline-flex', children, ...rest }) {
  return (
    <button
      type="button"
      className={cn(
        'relative flex-none items-center justify-center transition-all duration-180',
        small ? 'size-[31px] rounded-[9px]' : 'size-[38px] rounded-[11px]',
        ICON_BTN_TONE[tone],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ---------- avatar ---------- */
const AVATAR = {
  md: 'size-9 text-[14px]',
  top: 'size-9 border-2 border-white text-[14px] shadow-[0_0_0_1.5px_var(--color-line)]',
  sm: 'size-[30px] text-[12px]',
  lg: 'size-[84px] text-[30px] shadow-[0_14px_30px_-12px_rgba(22,119,242,.55)]'
};
export function Avatar({ size = 'md', children }) {
  return (
    <span
      className={cn(
        'inline-flex flex-none items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-blue),#0A4FB5)] font-bold text-white uppercase',
        AVATAR[size]
      )}
    >
      {children}
    </span>
  );
}

/* ---------- stat cards ---------- */
const STAT_IC = {
  red: 'bg-crit-bg text-crit',
  green: 'bg-ok-bg text-ok',
  blue: 'bg-info-bg text-info',
  orange: 'bg-warn-bg text-warn'
};
export function StatIcon({ color, icon }) {
  return (
    <span className={cn('inline-flex size-12 flex-none items-center justify-center rounded-[13px]', STAT_IC[color])}>
      <Icon name={icon} className="size-[22px]" />
    </span>
  );
}

export function StatCard({ icon, color, label, value, trend, trendLabel }) {
  const up = trend > 0, flat = trend === 0;
  let trendIcon = 'activity', trendText = trendLabel || 'Live', trendCls = 'bg-muted text-txt-2';
  if (trend != null) {
    trendIcon = flat ? 'activity' : up ? 'arrowUp' : 'arrowDown';
    trendText = flat ? '0% — stable' : `${up ? '+' : ''}${trend}% vs last week`;
    trendCls = flat ? 'bg-muted text-txt-2' : up ? 'bg-ok-bg text-ok' : 'bg-crit-bg text-crit';
  }
  return (
    <Card className="relative flex items-center gap-[15px] overflow-hidden">
      <StatIcon color={color} icon={icon} />
      <div>
        <div className="text-[12.5px] font-medium text-txt-2">{label}</div>
        <h2 className="font-poppins text-[25px] font-bold tracking-[-.3px] mobile:text-[22px]">{value}</h2>
        <span className={cn('mt-[5px] inline-flex items-center gap-1 rounded-[20px] px-[9px] py-0.5 text-[11.5px] font-bold', trendCls)}>
          <Icon name={trendIcon} className="size-3" />
          {trendText}
        </span>
      </div>
    </Card>
  );
}

/* ---------- forms ---------- */
export const FORM_GRID = 'grid grid-cols-[1fr_1fr] gap-3.5 tablet:grid-cols-[1fr]';
export const LABEL = 'mb-1.5 block text-[12.5px] font-semibold text-txt';
export const SELECT =
  'select-chevron cursor-pointer appearance-none rounded-[11px] border-[1.5px] border-line bg-white py-[9.5px] pr-[34px] pl-3 text-[13px] font-medium text-txt focus:border-blue focus:shadow-focus focus:outline-none';
export const MINI_INPUT =
  'w-[200px] max-w-full rounded-[10px] border-[1.5px] border-line bg-white px-3 py-2 text-[13px] focus:border-blue focus:outline-none';

export const inputCls = invalid => cn(
  'w-full rounded-[11px] border-[1.5px] bg-[#FBFDFF] px-[13px] py-2.5 text-[13.5px] transition-all duration-180 focus:bg-white focus:shadow-focus focus:outline-none',
  invalid ? 'border-crit' : 'border-line focus:border-blue'
);

/* Input with a leading icon (login + reset-password forms). */
export const WRAP_INPUT =
  'w-full rounded-[11px] border-[1.5px] border-line bg-[#FBFDFF] py-2.5 pr-[13px] pl-[38px] text-[13.5px] transition-all duration-180 focus:border-blue focus:bg-white focus:shadow-focus focus:outline-none';

export function Field({ label, htmlFor, full, children }) {
  return (
    <div className={cn('mb-[15px]', full && 'col-span-full')}>
      <label className={LABEL} htmlFor={htmlFor}>{label}</label>
      {children}
    </div>
  );
}

export function ErrorText({ show, children }) {
  return <small className={cn('mt-[5px] text-[12px] font-medium text-crit', show ? 'block' : 'hidden')}>{children}</small>;
}

/* ---------- tables ---------- */
export function Table({ children }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[640px] border-collapse">{children}</table>
    </div>
  );
}
export function Th({ right, children }) {
  return (
    <th
      className={cn(
        'border-b border-line bg-soft px-3.5 py-[11px] text-[11px] font-bold tracking-[.07em] whitespace-nowrap text-txt-2 uppercase',
        right ? 'text-right' : 'text-left'
      )}
    >
      {children}
    </th>
  );
}
export function Tr({ onClick, children }) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        'transition-[background] duration-140 hover:bg-[#F6FAFF] [&:last-child>td]:border-b-0',
        onClick && 'cursor-pointer'
      )}
    >
      {children}
    </tr>
  );
}
export function Td({ children }) {
  return (
    <td className="border-b border-line-soft px-3.5 py-3 align-middle text-[13px] whitespace-nowrap">{children}</td>
  );
}
export function EmptyRow({ colSpan, children }) {
  return (
    <Tr>
      <td colSpan={colSpan} className="border-b border-line-soft p-[30px] text-center align-middle text-[13px] whitespace-nowrap text-txt-3">
        {children}
      </td>
    </Tr>
  );
}

/* ---------- details / modals ---------- */
export const DETAIL_GRID = 'grid grid-cols-[1fr_1fr] gap-3 tablet:grid-cols-[1fr]';
export const DT = 'text-[11px] font-bold tracking-[.07em] text-txt-3 uppercase';
export function Detail({ label, mono, full, children }) {
  return (
    <div className={full ? 'col-span-full' : undefined}>
      <div className={DT}>{label}</div>
      <div className={cn('mt-[3px] text-[13.5px] font-semibold break-all', mono && 'font-mono')}>{children}</div>
    </div>
  );
}
export function DescBox({ children }) {
  return (
    <div className="rounded-[11px] border border-line bg-soft px-3.5 py-3 text-[13px] leading-[1.6] text-txt-2">{children}</div>
  );
}

export function ModalHead({ title, sub, onClose }) {
  return (
    <div className="mb-[18px] flex items-start justify-between gap-3">
      <div>
        <h3 className="font-poppins text-[17px] font-bold">{title}</h3>
        <p className="mt-0.5 text-[12.5px] text-txt-2">{sub}</p>
      </div>
      <IconButton onClick={onClose}><Icon name="x" /></IconButton>
    </div>
  );
}
export function ModalFoot({ start, children }) {
  return (
    <div className={cn('mt-[22px] flex flex-wrap gap-2.5', start ? 'justify-start' : 'justify-end')}>{children}</div>
  );
}

/* ---------- misc ---------- */
export function SvcRow({ name, state }) {
  return (
    <div className="flex items-center gap-[13px] border-b border-line-soft px-1 py-[11px] last:border-b-0">
      <span className="text-[13px] font-semibold">{name}</span>
      <span className="ml-auto text-[12px] font-semibold text-ok">{state}</span>
    </div>
  );
}

export function RepSum({ label, value }) {
  return (
    <div className="rounded-xl border border-line bg-soft p-3.5">
      <div className="text-[10.5px] font-bold tracking-[.07em] text-txt-3 uppercase">{label}</div>
      <strong className="mt-1 block font-poppins text-[21px]">{value}</strong>
    </div>
  );
}
