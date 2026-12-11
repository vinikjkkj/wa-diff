__d(
  "WAWebSharableEventNavNuxGating",
  [
    "WAWebNux",
    "WAWebSharableEventGatingUtils",
    "WAWebSharableEventNewBadgeStore",
    "WAWebUserPrefsNuxPreferences",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("WAWebWorkFeature").isWork() ||
        !o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabled() ||
        o(
          "WAWebSharableEventNewBadgeStore",
        ).hasOpenedSharableEventsTabForNewBadge() ||
        o(
          "WAWebSharableEventNewBadgeStore",
        ).hasCreatedSharableEventForNewBadge() ||
        !o("WAWebUserPrefsNuxPreferences").nuxExistsInNuxSync(
          o("WAWebNux").NuxSyncKey.WEB_SHARABLE_EVENTS_ACTIVATION_BANNER,
        )
        ? !1
        : o("WAWebUserPrefsNuxPreferences").shouldShowNUX(
            o("WAWebNux").NUX.WEB_SHARABLE_EVENTS_NAV_NUX,
          );
    }
    l.isSharableEventNavNuxEligible = e;
  },
  98,
);
