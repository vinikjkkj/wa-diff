__d(
  "WAWebBBUserJourneyLog",
  [
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
      var e,
        n =
          o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProEnabled() &&
          !o(
            "WAWebBizBroadcastProOnboardingStatus",
          ).isBizBroadcastProNuxOnboardingStatusResolved(),
        r =
          (e = t.bbTier) != null
            ? e
            : n
              ? null
              : o(
                  "WAWebBizBroadcastProOnboardingStatus",
                ).getBizBroadcastProductTier();
      o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log({
        bbTier: r,
        entryPoint: t.entryPoint,
        entryPointDetails: t.entryPointDetails,
        extraAttributes: t.extraAttributes,
        featureName: o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
          .BUSINESS_BROADCAST,
        stickyEntryPoint: t.stickyEntryPoint,
        surface: t.surface,
        userActionTarget: t.userActionTarget,
        userActionType: t.action,
      });
    };
    l.logBusinessBroadcastUserJourney = e;
  },
  98,
);
