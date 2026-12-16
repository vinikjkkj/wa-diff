__d(
  "WAWebBizBroadcastTosReviewBannerUtils",
  [
    "WAWebBizBroadcastCoreTosDeferralGating",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastTos",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o(
          "WAWebBizBroadcastDeviceCapabilityCommon",
        ).isBizBroadcastEnabledAndDeviceSupported(!1) &&
        !o("WAWebBizBroadcastTos").isBizBroadcastTosAccepted() &&
        !o(
          "WAWebBizBroadcastCoreTosDeferralGating",
        ).isBizBroadcastCoreTosDeferredToReview()
      );
    }
    l.shouldShowBizBroadcastTosReviewBanner = e;
  },
  98,
);
