__d(
  "WAWebChatlistWDSRowsGate",
  ["WAWebMobilePlatforms", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("22829") && !o("WAWebMobilePlatforms").isSMB();
    }
    function s(t) {
      return e() && (!t || r("gkx")("30693"));
    }
    ((l.isChatlistWDSRowsEnabled = e), (l.isChatlistWDSRowsEnabledFor = s));
  },
  98,
);
