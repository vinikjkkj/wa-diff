__d(
  "CreatorMessagingGating.entrypointutils",
  ["LSThreadBitOffset", "ProfilePlusMessaging", "gkx", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("ProfilePlusMessaging").shouldEnableAPPlusWebInbox;
    }
    function s(e) {
      return o("LSThreadBitOffset").has(322, e);
    }
    function u() {
      var e;
      return r("justknobx")._("7664")
        ? c()
        : (e = r("qex")._("157")) != null
          ? e
          : !1;
    }
    function c() {
      return r("justknobx")._("7664") && r("gkx")("29377");
    }
    ((l.isAPPlusWebInboxEnabled = e),
      (l.isEligibleForCrmUpdates = s),
      (l.isIAFoldersEnabled = u),
      (l.isWebInboxFoldersEnabled = c));
  },
  98,
);
