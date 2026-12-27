__d(
  "KeyframesVersionLogger",
  ["CurrentUser", "KeyframesFramePerfTypedLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        appid: 256281040558,
        isemployee: r("CurrentUser").isEmployee() ? 1 : 0,
      },
      s = { USE_LEGACY: "keyframes2_used", USE_MODERN: "keyframes3_used" };
    function u(t, n) {
      new (r("KeyframesFramePerfTypedLogger"))()
        .setAppID(e.appid)
        .setIsemployee(e.isemployee)
        .setName(t)
        .setExtras(n != null ? n : void 0)
        .log();
    }
    var c = {
      logLegacy: function (t) {
        u(s.USE_LEGACY, t);
      },
      logModern: function (t) {
        u(s.USE_MODERN, t);
      },
    };
    l.KeyframesVersionLogger = c;
  },
  98,
);
