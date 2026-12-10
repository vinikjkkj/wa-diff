__d(
  "WAWebBizBroadcastForYouScheduledRefresh",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebCmd",
    "WAWebStatusCollection",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s() {
      if (!o("WAWebCmd").Cmd.isMainStreamReadyMd) {
        o("WAWebCmd").Cmd.once == null ||
          o("WAWebCmd").Cmd.once("main_stream_mode_ready_from_bridge", s);
        return;
      }
      if (!o("WAWebStatusCollection").StatusCollection.isStartupSyncSettled()) {
        o("WAWebStatusCollection").StatusCollection.once("sync", s);
        return;
      }
      if (
        o(
          "WAWebBizBroadcastDeviceCapabilityCommon",
        ).isBizBroadcastEnabledAndDeviceSupported(!1)
      )
        try {
          if (!(await u())) return;
          var t = await r("JSResourceForInteraction")(
              "WAWebBizBroadcastForYouRefresh",
            )
              .__setRef("WAWebBizBroadcastForYouScheduledRefresh")
              .load(),
            n = t.refreshScheduledForYouSuggestion;
          await n();
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "BB For You scheduled refresh failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-for-you-scheduled-refresh-failed");
        }
    }
    async function u() {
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
    l.runForYouScheduledRefresh = s;
  },
  98,
);
