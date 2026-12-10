__d(
  "WAWebBizBroadcastProSendDiagnostics",
  [
    "WAWebBBLoggerTypes",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumBbTierType",
    "WAWebWamEnumSmbFeatureNameEnum",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      (n === void 0 &&
        (n = o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON),
        o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log({
          bbTier: o("WAWebWamEnumBbTierType").BB_TIER_TYPE.PRO,
          entryPoint: e,
          extraAttributes: t,
          featureName: o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
            .BUSINESS_BROADCAST,
          stickyEntryPoint: !1,
          surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
          userActionTarget: n,
          userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
            .SMB_USER_ACTION_TYPE_ENUM.VALIDATION,
        }));
    }
    l.logProSendBlocked = e;
  },
  98,
);
