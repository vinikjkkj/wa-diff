__d(
  "WAWebBizBroadcastProWebOnboardingEligibility",
  [
    "JSResourceForInteraction",
    "WAWebBizBroadcastEligibilityCache",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBizBroadcastProOnboardingStatusType",
    "WAWebBizBroadcastProWebOnboardingGating",
    "WAWebCoexProductStateStore",
    "WAWebCoexStateSyncCoordinator",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsMultiDevice",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
      "WAWebRefreshBusinessEligibility",
    ).__setRef("WAWebBizBroadcastProWebOnboardingEligibility");
    async function s() {
      if (
        !o(
          "WAWebBizBroadcastProWebOnboardingGating",
        ).isBizBroadcastProWebOnboardingEnabled()
      )
        return "phone";
      var e = Date.now(),
        t = u();
      if (
        (await Promise.all([
          o("WAWebCoexStateSyncCoordinator").requestCoexStateRefresh(
            "status_change",
          ),
          c(),
        ]),
        t == null || t !== u())
      )
        return "refused";
      var n = o(
        "WAWebBizBroadcastProOnboardingStatus",
      ).getBizBroadcastProNuxOnboardingStatus();
      if (
        n ===
        o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
          .ONBOARDED
      )
        return "complete";
      if (
        n !==
        o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
          .ELIGIBLE_TO_ONBOARD
      )
        return "refused";
      var r = o("WAWebCoexProductStateStore").getCoexProductState();
      return r == null || r.fetchedAtMs < e
        ? "phone"
        : r.surfaces.length > 0 &&
            !o(
              "WAWebUserPrefsMultiDevice",
            ).getIsHostedMeAccountFromLocalStorage()
          ? "refused"
          : o(
                "WAWebUserPrefsMultiDevice",
              ).getIsHostedMeAccountFromLocalStorage() &&
              !r.isBspHosted &&
              !r.surfaces.includes("bspOrInbox") &&
              r.surfaces.some(function (e) {
                return e === "ai" || e === "automation" || e === "bbPro";
              })
            ? "web"
            : "phone";
    }
    function u() {
      var e;
      return (e = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid(!1)) == null
        ? void 0
        : e.toString();
    }
    async function c() {
      var t = Date.now(),
        n = await e.load(),
        a = n.refreshBusinessEligibilityIfNeeded;
      await a({ force: !0, rethrowOnFailure: !0 });
      var i = o("WAWebBizBroadcastEligibilityCache").readCache();
      if (i == null || i.lastSuccessAt < t)
        throw r("err")("BB Pro eligibility did not refresh");
    }
    l.resolveBBProWebOnboardingRoute = s;
  },
  98,
);
