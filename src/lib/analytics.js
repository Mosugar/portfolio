// Google Analytics 4 through gtag.js, no library. Only in production builds, and only when VITE_GA_ID is set.
// Page views: GA4's Enhanced Measurement already counts route changes (browser history), so nothing is sent by hand here.

const GA_ID = import.meta.env.VITE_GA_ID;

export const analyticsEnabled = import.meta.env.PROD && Boolean(GA_ID);

export const initAnalytics = () => {
  if (!analyticsEnabled || window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the arguments object itself, so this has to stay a plain function
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  // Consent Mode v2: nothing is stored until the visitor says yes
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  // A visitor who already said yes on an earlier visit is measured from the first page
  if (getConsent() === 'granted') window.gtag('consent', 'update', { analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
};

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

export const setConsent = (choice) => {
  try { localStorage.setItem(CONSENT_KEY, choice); } catch { /* private mode: the banner will ask again next visit */ }
  window.gtag?.('consent', 'update', { analytics_storage: choice });
  // Taking consent back also removes the cookies GA already set (_ga, _ga_<id>)
  if (choice === 'denied') {
    const domain = window.location.hostname.replace(/^www\./, '');
    for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga'))) {
      for (const d of ['', `; domain=.${domain}`]) document.cookie = `${name}=; max-age=0; path=/${d}`;
    }
  }
};

// Shows the banner again (footer "Cookies" link), so the choice can be changed at any time
export const openConsent = () => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));

// Custom events (outbound links and file downloads are already tracked by Enhanced Measurement).
// Without consent, gtag sends them without cookies, as Consent Mode decides
export const trackEvent = (name, params) => {
  if (analyticsEnabled) window.gtag?.('event', name, params);
};
