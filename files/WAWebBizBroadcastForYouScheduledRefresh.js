__d(
  "WAWebBizBroadcastForYouScheduledRefresh",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebCmd",
    "WAWebStatusCollection",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s() {
      if (!o("WAWebCmd").Cmd.isMainStreamReadyMd) {
        o("WAWebCmd").Cmd.once == null ||
          o("WAWebCmd").Cmd.once("main_stream_mode_ready_from_bridge", s);
        return;
      }
      if (!o("WAWebStatusCollection").StatusCollection.isStartupSyncSettled()) {
        o("WAWebStatusCollection").StatusCollection.once("sync", s);
        return;
      }
      o(
        "WAWebBizBroadcastDeviceCapabilityCommon",
      ).isBizBroadcastEnabledAndDeviceSupported(!1) &&
        r("JSResourceForInteraction")("WAWebBizBroadcastForYouRefresh")
          .__setRef("WAWebBizBroadcastForYouScheduledRefresh")
          .load()
          .then(function (e) {
            var t = e.refreshForYouSuggestion;
            return t();
          })
          .catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "BB For You scheduled refresh failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("bb-for-you-scheduled-refresh-failed");
          });
    }
    l.runForYouScheduledRefresh = s;
  },
  98,
);
