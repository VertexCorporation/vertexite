'use strict';

// Cal.com inline embed for the Vertex Expanse event.
(function (window, scriptUrl) {
  const queue = (api, args) => api.q.push(args);
  window.Cal = window.Cal || function (...args) {
    const cal = window.Cal;
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      const script = document.createElement('script');
      script.src = scriptUrl;
      document.head.appendChild(script);
      cal.loaded = true;
    }
    if (args[0] === 'init' && typeof args[1] === 'string') {
      const namespace = args[1];
      const api = cal.ns[namespace] ||= (...command) => queue(api, command);
      api.q ||= [];
      queue(api, args);
      queue(cal, ['initNamespace', namespace]);
      return;
    }
    queue(cal, args);
  };
})(window, 'https://app.cal.com/embed/embed.js');

Cal('init', 'expanse', {origin: 'https://app.cal.com'});
Cal.ns.expanse('inline', {
  elementOrSelector: '#expanse-calendar',
  calLink: 'team/vertex/expanse',
  config: {
    layout: 'month_view',
    useSlotsViewOnSmallScreen: 'true',
    theme: document.documentElement.dataset.theme,
  },
});
Cal.ns.expanse('ui', {hideEventTypeDetails: false, layout: 'month_view'});
