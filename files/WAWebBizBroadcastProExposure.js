__d(
  "WAWebBizBroadcastProExposure",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProOnboardingStatus",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebRefreshBusinessEligibility",
      ).__setRef("WAWebBizBroadcastProExposure"),
      u = async function (t) {
        var e = await s.load();
        return e.refreshBusinessEligibilityIfNeeded(t);
      };
    function c(e) {
      var t = e === void 0 ? {} : e,
        n = t.refreshEligibility,
        r = n === void 0 ? u : n;
      o(
        "WAWebBizBroadcastDeviceCapabilityCommon",
      ).isBizBroadcastProExperimentCandidate() && d(r);
    }
    async function d(t) {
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
    l.logBizBroadcastProEntryExposure = c;
  },
  98,
);
