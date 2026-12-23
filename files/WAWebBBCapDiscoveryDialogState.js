__d(
  "WAWebBBCapDiscoveryDialogState",
  [
    "Promise",
    "WAWebBBCapDiscoveryArm",
    "WAWebBBCapDiscoveryNuxSyncWriter",
    "WAWebBizBroadcastProOnboardingStatusType",
    "WAWebBizBroadcastTos",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebNux",
    "WAWebUserPrefsNuxPreferences",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "dialog_seen",
      u = "web_home_viewed";
    function c(e, t) {
      return !e || !p(t.coreAccepted) || !_(t.onboardingStatus)
        ? "sync_pending"
        : f(t)
          ? "seen"
          : "unseen";
    }
    function d() {
      return o("WAWebBBCapDiscoveryNuxSyncWriter").acknowledgeDiscoveryKey(s);
    }
    function m() {
      return !o("WAWebBBCapDiscoveryArm").isBBCapDiscoveryEnabled() || g(u)
        ? (e || (e = n("Promise"))).resolve()
        : o("WAWebBBCapDiscoveryNuxSyncWriter").acknowledgeDiscoveryKey(u);
    }
    function p(e) {
      return (
        e ||
        o("WAWebBizBroadcastTos").getBizBroadcastTosSyncResult() === "success"
      );
    }
    function _(e) {
      return (
        e != null ||
        !o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProEnabled()
      );
    }
    function f(e) {
      var t = e.coreAccepted,
        n = e.onboardingStatus;
      return (
        t ||
        n ===
          o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
            .ONBOARDED ||
        g(s) ||
        g(u)
      );
    }
    function g(e) {
      return o("WAWebUserPrefsNuxPreferences")
        .getNuxSyncList()
        .includes(String(o("WAWebNux").getBBCapDiscoveryNuxSyncKey(e)));
    }
    ((l.readDialogState = c),
      (l.markDialogSeen = d),
      (l.recordWebHomeView = m));
  },
  98,
);
