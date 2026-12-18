// Google Analytics 4 through gtag.js, no library. Only in production builds, and only when VITE_GA_ID is set.
// Strict CNIL mode: nothing is loaded from Google before the visitor clicks Accept (or accepted on an earlier visit).
// Page views: GA4's Enhanced Measurement already counts route changes (browser history), so nothing is sent by hand here.

const GA_ID = import.meta.env.VITE_GA_ID;

export const analyticsEnabled = import.meta.env.PROD && Boolean(GA_ID);

// The visitor's choice, kept in localStorage: 'granted', 'denied', or null while they haven't chosen
const CONSENT_KEY = 'analytics-consent';
export const CONSENT_OPEN_EVENT = 'app:consent-open';

export const getConsent = () => {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    return saved === 'granted' || saved === 'denied' ? saved : null;
  } catch {
    return null;
  }
};

// Google's own opt-out switch: while it's set, gtag.js sends nothing for this ID
const DISABLE_FLAG = `ga-disable-${GA_ID}`;

const tracking = () => analyticsEnabled && Boolean(window.gtag) && !window[DISABLE_FLAG];

// Inject gtag.js. Only ever called once consent is granted
const startTracking = () => {
  window[DISABLE_FLAG] = false;
  if (window.gtag) {
    // Accepted again after taking it back on this page: gtag.js is already there
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }

  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the arguments object itself, so this has to stay a plain function
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  // Consent Mode v2: only analytics is allowed, never ads
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
};

// Remove the cookies GA set (_ga, _ga_<id>), on this host and on the parent domain
const deleteGaCookies = () => {
  const domain = window.location.hostname.replace(/^www\./, '');
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga'))) {
    for (const d of ['', `; domain=.${domain}`]) document.cookie = `${name}=; max-age=0; path=/${d}`;
  }
};

// On page load: start only for a visitor who already said yes
export const initAnalytics = () => {
  if (analyticsEnabled && getConsent() === 'granted') startTracking();
};

export const setConsent = (choice) => {
  try { localStorage.setItem(CONSENT_KEY, choice); } catch { /* private mode: the banner will ask again next visit */ }
  if (!analyticsEnabled) return;
  if (choice === 'granted') {
    startTracking();
    return;
  }
  // Refused, or taken back from the footer: stop sending and forget the visitor
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
    window[DISABLE_FLAG] = true;
  }
  deleteGaCookies();
};

// Shows the banner again (footer "Cookies" link), so the choice can be changed at any time
export const openConsent = () => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));

// Custom events (outbound links and file downloads are already tracked by Enhanced Measurement), only while consent holds
export const trackEvent = (name, params) => {
  if (tracking()) window.gtag('event', name, params);
};
