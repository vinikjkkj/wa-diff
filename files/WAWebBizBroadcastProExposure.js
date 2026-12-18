__d(
  "WAWebBizBroadcastProExposure",
  [
    "WALogger",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProOnboardingStatus",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t = e.refreshEligibility;
      o(
        "WAWebBizBroadcastDeviceCapabilityCommon",
      ).isBizBroadcastProExperimentCandidate() && u(t);
    }
    async function u(t) {
      try {
        (o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).isBizBroadcastProNuxOnboardingStatusResolved() ||
          (await t({ force: !1, rethrowOnFailure: !0 })),
          o(
            "WAWebBizBroadcastDeviceCapabilityCommon",
          ).isBizBroadcastProEntrypointEnabledForStatus(
            o(
              "WAWebBizBroadcastProOnboardingStatus",
            ).getBizBroadcastProNuxOnboardingStatus(),
            !0,
          ));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Failed to log BB Pro exposure",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("bb-pro-exposure-failed");
      }
    }
    l.logBizBroadcastProEntryExposure = s;
  },
  98,
);
