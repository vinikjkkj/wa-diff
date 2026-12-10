__d(
  "WAWebVoipCallsTabAwarenessPromoGating",
  [
    "WAWebGuestCallingDiscoverabilityGating",
    "WAWebNux",
    "WAWebUserPrefsNuxPreferences",
    "WAWebVoipGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return !o("WAWebVoipGatingUtils").canCreateGuestCallLinks() ||
        !o(
          "WAWebGuestCallingDiscoverabilityGating",
        ).isAwarenessCallsTabPromoEnabled()
        ? !1
        : o("WAWebUserPrefsNuxPreferences").shouldShowNUX(
            o("WAWebNux").NUX.NEW_CALL_LINK_AWARENESS_PROMO,
          );
    }
    function s() {
      o("WAWebUserPrefsNuxPreferences").setNUX(
        o("WAWebNux").NUX.NEW_CALL_LINK_AWARENESS_PROMO,
        { views: 1 },
      );
    }
    ((l.shouldShowCallsTabAwarenessPromo = e),
      (l.dismissCallsTabAwarenessPromo = s));
  },
  98,
);
