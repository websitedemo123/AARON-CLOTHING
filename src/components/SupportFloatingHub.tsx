import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Headset, X } from 'lucide-react';

interface SocialAction {
  id: string;
  label: string;
  href: string;
  bgClass: string;
  x: number;
  y: number;
  icon: React.ReactNode;
}

const SOCIAL_ACTIONS: SocialAction[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com',
    bgClass: 'bg-[#1877F2] text-white',
    x: 0,
    y: -116,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
      </svg>
    ),
  },
  {
    id: 'messenger',
    label: 'Messenger',
    href: 'https://www.messenger.com',
    bgClass: 'bg-[#0084FF] text-white',
    x: -56,
    y: -100,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.44 5.49 3.7 7.19V22l3.42-1.88c.91.25 1.88.39 2.88.39 5.52 0 10-4.14 10-9.26S17.52 2 12 2zm1.03 12.46-2.55-2.72-4.97 2.72 5.47-5.81 2.61 2.72 4.91-2.72-5.47 5.81z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/8801700004820',
    bgClass: 'bg-[#25D366] text-white',
    x: -98,
    y: -58,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.34a9.96 9.96 0 0 0 4.94 1.3h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2zm5.83 14.23c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.06.92 2.21.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.13.08.73-.17 1.43z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com',
    bgClass: 'bg-[#111113] text-white border border-neutral-700',
    x: -116,
    y: -2,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.2 8.2 0 0 0 4.76 1.52V6.94c-.34 0-.68-.09-1-.25z" />
      </svg>
    ),
  },
];

export function SupportFloatingHub() {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed bottom-20 lg:bottom-5 right-4 lg:right-5 z-40">
      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Orbiting Social Support Circles */}
        <AnimatePresence>
          {open &&
            SOCIAL_ACTIONS.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat on ${item.label}`}
                title={item.label}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0, x: item.x, y: item.y }
                    : { opacity: 0, scale: 0.25, x: 0, y: 0, rotate: -360 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, x: item.x, y: item.y }
                    : { opacity: 1, scale: 1, x: item.x, y: item.y, rotate: 0 }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.2, x: 0, y: 0, rotate: 240 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 22,
                  delay: shouldReduceMotion ? 0 : idx * 0.055,
                }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.12 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                className={`group absolute w-11 h-11 rounded-full flex items-center justify-center shadow-lg ${item.bgClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]`}
              >
                {item.icon}
                <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-neutral-950 text-white text-[10px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  {item.label}
                </span>
              </motion.a>
            ))}
        </AnimatePresence>

        {/* Main Circular Support Trigger */}
        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close support channels' : 'Open customer support channels'}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: open ? 180 : 0 }
          }
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51] ${
            open
              ? 'bg-neutral-950 text-white'
              : 'bg-[#C86D51] hover:bg-[#B2593E] text-white'
          }`}
        >
          {open ? (
            <X className="w-5 h-5" strokeWidth={2} />
          ) : (
            <Headset className="w-5 h-5" strokeWidth={2} />
          )}
        </motion.button>
      </div>
    </div>
  );
}
