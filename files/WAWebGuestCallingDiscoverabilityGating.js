__d(
  "WAWebGuestCallingDiscoverabilityGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = 2,
      u = 4;
    function c() {
      return _(e);
    }
    function d() {
      return _(u);
    }
    function m() {
      return _(s);
    }
    function p() {
      return o("WAWebABProps").getABPropConfigValue(
        "guest_calling_discoverability_logging_enabled",
      );
    }
    function _(e) {
      return f(
        o("WAWebABProps").getABPropConfigValue(
          "guest_calling_discoverability_awareness",
        ),
        e,
      );
    }
    function f(e, t) {
      return Math.floor(e / t) % 2 === 1;
    }
    ((l.isAwarenessHostAloneTextEnabled = c),
      (l.isAwarenessNewCallLinkSubtitleEnabled = d),
      (l.isAwarenessCallsTabPromoEnabled = m),
      (l.isGuestCallingDiscoverabilityLoggingEnabled = p));
  },
  98,
);
