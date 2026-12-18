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
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
};
