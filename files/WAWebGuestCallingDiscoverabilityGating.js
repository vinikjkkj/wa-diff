__d(
  "WAWebGuestCallingDiscoverabilityGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = 2,
      u = 4;
    function c() {
      return p(e);
    }
    function d() {
      return p(u);
    }
    function m() {
      return p(s);
    }
    function p(e) {
      return _(
        o("WAWebABProps").getABPropConfigValue(
          "guest_calling_discoverability_awareness",
        ),
        e,
      );
    }
    function _(e, t) {
      return Math.floor(e / t) % 2 === 1;
    }
    ((l.isAwarenessHostAloneTextEnabled = c),
      (l.isAwarenessNewCallLinkSubtitleEnabled = d),
      (l.isAwarenessCallsTabPromoEnabled = m));
  },
  98,
);
