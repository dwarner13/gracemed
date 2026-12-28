import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown } from 'lucide-react';
import { bookingOptions } from '../data/clinic';

interface BookingMenuProps {
  mobile?: boolean;
  onSelect?: () => void;
  className?: string;
  children?: ReactNode;
  align?: 'start' | 'end';
}

/**
 * One appointment chooser for every site-wide booking button. The floating
 * panel is portalled above page sections so hero overflow and animation
 * stacking contexts cannot clip it. Mobile navigation expands in place.
 */
const BookingMenu = ({ mobile = false, onSelect, className, children, align = 'end' }: BookingMenuProps) => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<CSSProperties>({});
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLUListElement>(null);
  const listId = useId();

  const closeAndFocus = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    if (!open || mobile) return;
    const reposition = () => {
      const rect = trigger.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.bottom <= 0 || rect.top >= window.innerHeight) {
        setOpen(false);
        return;
      }
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight;
      const width = Math.min(288, viewportWidth - 24);
      const left = Math.max(12, Math.min(align === 'end' ? rect.right - width : rect.left, viewportWidth - width - 12));
      const below = Math.max(0, viewportHeight - rect.bottom - 20);
      const above = Math.max(0, rect.top - 20);
      const desired = panel.current?.scrollHeight || 365;
      const down = below >= desired || below >= above;
      const space = down ? below : above;
      setPosition({
        position: 'fixed',
        left,
        width,
        maxHeight: space,
        ...(down ? { top: rect.bottom + 8 } : { bottom: viewportHeight - rect.top + 8 }),
      });
    };
    reposition();
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
    };
  }, [open, mobile, align]);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector('a')?.focus({ preventScroll: true });
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node &&
          !wrapper.current?.contains(event.target) &&
          !panel.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  const defaultClass = `flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-blue-600 py-2 font-medium text-white transition duration-300 hover:bg-blue-700 ${mobile ? 'w-full px-4' : 'px-4 xl:px-6'}`;

  const menu = (
    <ul
      ref={panel}
      id={listId}
      hidden={!open}
      style={mobile ? undefined : position}
      className={`rounded-md border border-gray-200 bg-white py-1 text-left shadow-lg ${mobile ? 'mt-2 w-full' : 'z-[100] overflow-y-auto overscroll-contain'}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          closeAndFocus();
        }
        if (event.key === 'Tab') {
          const links = panel.current?.querySelectorAll('a');
          if (!links?.length) return;
          if ((event.shiftKey && document.activeElement === links[0]) ||
              (!event.shiftKey && document.activeElement === links[links.length - 1])) {
            event.preventDefault();
            closeAndFocus();
          }
        }
      }}
    >
      {bookingOptions.map(({ label, url }) => (
        <li key={url}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 focus-visible:bg-blue-50 focus-visible:text-blue-700 focus-visible:outline-none"
            onClick={() => {
              closeAndFocus();
              onSelect?.();
            }}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={wrapper} className={mobile ? 'w-full' : 'relative inline-flex'}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            event.preventDefault();
            closeAndFocus();
          }
        }}
        className={`${className || defaultClass} ${mobile ? '' : 'flex-1'} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
      >
        {children || 'Book Appointment'}
        <ChevronDown size={18} aria-hidden="true" className={`ml-1 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {mobile ? menu : createPortal(menu, document.body)}
    </div>
  );
};

export default BookingMenu;
