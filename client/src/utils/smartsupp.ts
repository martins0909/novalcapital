
declare global {
  interface Window {
    _smartsupp: any;
    smartsupp: any;
  }
}

export function loadSmartsupp(key: string) {
  if (typeof window === 'undefined') return;
  if (window._smartsupp) return; // Already loaded

  window._smartsupp = window._smartsupp || {};
  window._smartsupp.key = key;

  (window as any).smartsupp = (window as any).smartsupp || function() {
    ((window as any).smartsupp._ = (window as any).smartsupp._ || []).push(arguments);
  };

  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.charset = 'utf-8';
  script.async = true;
  script.src = 'https://www.smartsuppchat.com/loader.js?';
  script.id = 'smartsupp-script';

  const firstScript = document.getElementsByTagName('script')[0];
  if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
  } else {
      document.head.appendChild(script);
  }
}
