__d(
  "WAWebBizBroadcastCoreTosDeferralGating",
  [
    "WAWebABProps",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBizBroadcastProOnboardingStatusType",
    "WAWebBusinessBroadcastsGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        !s() &&
        o("WAWebABProps").getABPropConfigValue(
          "smbw_bb_move_tos_to_review_screen",
        )
      );
    }
    function s() {
      return o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProEnabled()
        ? (function (e) {
            return e ===
              o("WAWebBizBroadcastProOnboardingStatusType")
                .BBProOnboardingStatus.ONBOARDED
              ? !0
              : e ===
                    o("WAWebBizBroadcastProOnboardingStatusType")
                      .BBProOnboardingStatus.ELIGIBLE_TO_ONBOARD || e === null
                ? o(
                    "WAWebBizBroadcastDeviceCapabilityCommon",
                  ).getPrimarySupportsBusinessBroadcastPro()
                : !1;
          })(
            o(
              "WAWebBizBroadcastProOnboardingStatus",
            ).getBizBroadcastProNuxOnboardingStatus(),
          )
        : !1;
    }
    l.isBizBroadcastCoreTosDeferredToReview = e;
  },
  98,
);
