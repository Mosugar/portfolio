// Framer Motion presets shared by the sections, so every reveal moves the same way

// Fast start, long soft landing
export const EASE_OUT = [0.22, 1, 0.36, 1];

// Section blocks rising into place as they scroll into view
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_OUT } },
};

// Shorter rise, for content that is already on screen when the page opens
export const fadeUpSmall = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};
