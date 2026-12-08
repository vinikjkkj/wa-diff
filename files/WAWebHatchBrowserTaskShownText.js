__d(
  "WAWebHatchBrowserTaskShownText",
  ["WAWebHatchBrowserTaskState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /<\/?[a-z][\w:-]*(?:\s[^<>]*)?\/?>/i;
    function s(e) {
      return babelHelpers.extends({}, e, {
        activityTitle: u(e.activityTitle),
        siteDomain: u(e.siteDomain),
        statusLabel: u(e.statusLabel),
        title: u(e.title),
      });
    }
    function u(t) {
      var n = o("WAWebHatchBrowserTaskState").nonBlank(t);
      return n != null && e.test(n) ? null : t;
    }
    ((l.withPlainBrowserTaskText = s), (l.withoutBrowserTaskMarkup = u));
  },
  98,
);
