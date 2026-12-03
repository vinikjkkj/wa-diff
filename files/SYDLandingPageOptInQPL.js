__d(
  "SYDLandingPageOptInQPL",
  ["AdsManagerQPLUserFlowLogger", "QPLUserFlow", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("qpl")._(270216332, "3606"),
      s = 6e4,
      u = "missing_ad_account",
      c = "opt_in_write_failed",
      d = null;
    function m(e) {
      return d != null && e === d;
    }
    function p() {
      ((d = null),
        o("AdsManagerQPLUserFlowLogger").start(e, { timeoutInMs: s }));
    }
    function _(e) {
      d = e;
    }
    function f() {
      ((d = null), r("QPLUserFlow").endFailure(e, u));
    }
    function g(t) {
      m(t) && ((d = null), r("QPLUserFlow").endSuccess(e));
    }
    function h(t, n) {
      m(t) && ((d = null), r("QPLUserFlow").endFailure(e, c, { error: n }));
    }
    ((l.startSYDLandingPageOptIn = p),
      (l.trackSYDLandingPageOptInWrite = _),
      (l.endSYDLandingPageOptInAsMissingAdAccount = f),
      (l.endSYDLandingPageOptInForSettingsWrite = g),
      (l.endSYDLandingPageOptInForSettingsWriteError = h));
  },
  98,
);
