__d(
  "adsMessengerDataModelSetPerformanceBoosterWelcomeMessage",
  [
    "AdsMessengerPageWelcomeMessageDataManager",
    "AdsUEditorHostIDs",
    "getPerformanceBoosterWelcomeMessageWithIcebreakers",
    "setByPath",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o, a, i, l, s) {
      var u = r("getPerformanceBoosterWelcomeMessageWithIcebreakers")(
          e,
          t,
          n,
          s,
        ),
        c = u.didSwitchToIcebreakers,
        d = u.json;
      return (
        c &&
          r("AdsMessengerPageWelcomeMessageDataManager").createCustomTemplate(
            o,
            String(n),
            JSON.stringify(d),
            a,
            r("AdsUEditorHostIDs").EDITING,
            i,
            !0,
            l,
          ),
        r("setByPath")(d, ["is_user_editing"], !1),
        d
      );
    }
    l.default = e;
  },
  98,
);
