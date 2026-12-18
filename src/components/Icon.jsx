import { ICONS } from '../lib/icons';
import { cn } from '../lib/utils';

/* className sets the size; the default 1em matches the original `svg.i`. */
export default function Icon({ name, className = 'size-[1em]' }) {
  return (
    <svg
      className={cn('block fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]', className)}
      viewBox="0 0 24 24"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || ICONS.info }}
    />
  );
}
