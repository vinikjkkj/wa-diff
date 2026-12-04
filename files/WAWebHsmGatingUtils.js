__d(
  "WAWebHsmGatingUtils",
  ["WAWebABProps", "justknobx"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("justknobx")._("8950");
    }
    function s() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_buttons_response_prop_removal_killswitch",
      );
    }
    ((l.isLimitedTimeOfferCopyExpiryEnabled = e),
      (l.shouldUseLegacyButtonsResponse = s));
  },
  98,
);
