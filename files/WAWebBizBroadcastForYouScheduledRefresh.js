__d(
  "WAWebBizBroadcastForYouScheduledRefresh",
  [
    "JSResourceForInteraction",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastForYouFailureLog",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebCmd",
    "WAWebStatusCollection",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      if (!o("WAWebCmd").Cmd.isMainStreamReadyMd) {
        o("WAWebCmd").Cmd.once == null ||
          o("WAWebCmd").Cmd.once("main_stream_mode_ready_from_bridge", e);
        return;
      }
      if (!o("WAWebStatusCollection").StatusCollection.isStartupSyncSettled()) {
        o("WAWebStatusCollection").StatusCollection.once("sync", e);
        return;
      }
      if (
        o(
          "WAWebBizBroadcastDeviceCapabilityCommon",
        ).isBizBroadcastEnabledAndDeviceSupported(!1)
      )
        try {
          if (!(await s())) return;
          var t = await r("JSResourceForInteraction")(
              "WAWebBizBroadcastForYouRefresh",
            )
              .__setRef("WAWebBizBroadcastForYouScheduledRefresh")
              .load(),
            n = t.refreshScheduledForYouSuggestion;
          await n();
        } catch (e) {
          o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
            "bb-for-you-scheduled-refresh-failed",
            "BB For You scheduled refresh failed",
            e,
          );
        }
    }
    async function s() {
      if (!o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProEnabled())
        return !0;
      var e = await r("JSResourceForInteraction")(
          "WAWebRefreshBusinessEligibility",
        )
          .__setRef("WAWebBizBroadcastForYouScheduledRefresh")
          .load(),
        t = e.refreshBusinessEligibilityIfNeeded;
      await t();
      var n = o(
        "WAWebBizBroadcastProOnboardingStatus",
      ).getBizBroadcastProNuxOnboardingStatus();
      return (
        n != null &&
        !o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProUser() &&
        !o(
          "WAWebBizBroadcastDeviceCapabilityCommon",
        ).isBizBroadcastProEntrypointEnabledForStatus(n)
      );
    }
    l.runForYouScheduledRefresh = e;
  },
  98,
);
