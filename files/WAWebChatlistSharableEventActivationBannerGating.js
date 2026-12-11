__d(
  "WAWebChatlistSharableEventActivationBannerGating",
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
        ).hasCreatedSharableEventForNewBadge()
        ? !1
        : !o("WAWebUserPrefsNuxPreferences").nuxExistsInNuxSync(
            o("WAWebNux").NuxSyncKey.WEB_SHARABLE_EVENTS_ACTIVATION_BANNER,
          );
    }
    l.shouldShowChatlistSharableEventActivationBanner = e;
  },
  98,
);
