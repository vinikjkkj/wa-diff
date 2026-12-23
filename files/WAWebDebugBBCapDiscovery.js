__d(
  "WAWebDebugBBCapDiscovery",
  [
    "WAWebBBCapDiscoveryBannerState",
    "WAWebBBCapDiscoveryDebugHooks",
    "WAWebBBCapDiscoveryLocalHour",
    "WAWebBBCapDiscoveryNuxSyncWriter",
    "WAWebNux",
    "WAWebNuxSync",
    "WAWebUserPrefsNuxPreferences",
  ],
  function (t, n, r, o, a, i, l) {
    var e = String(o("WAWebNux").getBBCapDiscoveryNuxSyncKey(""));
    function s() {
      var t = o("WAWebBBCapDiscoveryDebugHooks").discoveryNowMs();
      return babelHelpers.extends(
        {},
        o("WAWebBBCapDiscoveryBannerState").readBannerSyncState(),
        {
          localHourEndMs: o("WAWebBBCapDiscoveryLocalHour").getLocalHourEndMs(
            t,
          ),
          nowMs: t,
          pendingKeys: o("WAWebBBCapDiscoveryNuxSyncWriter").getPendingKeys(),
          syncedKeys: o("WAWebUserPrefsNuxPreferences")
            .getNuxSyncList()
            .filter(function (t) {
              return t.startsWith(e);
            }),
        },
      );
    }
    ((s.doc =
      "Read the Business Broadcast cap discovery state: synced start day, retirement, local hour end and pending NuxSync keys"),
      (s.paramsToExecute = []));
    async function u() {
      var t = o("WAWebUserPrefsNuxPreferences")
        .getNuxSyncList()
        .filter(function (t) {
          return t.startsWith(e);
        })
        .map(function (t) {
          return t.slice(e.length);
        });
      return (
        await Promise.all(
          t.map(function (e) {
            return r("WAWebNuxSync").unAcknowledgeNux(
              o("WAWebNux").getBBCapDiscoveryNuxSyncKey(e),
            );
          }),
        ),
        o("WAWebBBCapDiscoveryLocalHour").clearLocalHour(),
        o("WAWebBBCapDiscoveryNuxSyncWriter").clearPendingKeys(),
        t
      );
    }
    u.doc =
      "Unacknowledge only the cap discovery NuxSync keys and clear this browser\u2019s local hour and pending keys";
    function c(e) {
      o("WAWebBBCapDiscoveryDebugHooks").setDebugCapReply(e);
    }
    c.doc =
      "Replace the cap evidence reply after the real request: 'capped', 'not_capped', 'unknown', 'failed', 'pending' or null";
    function d(e) {
      return o("WAWebBBCapDiscoveryDebugHooks").resolvePendingCapReplies(e);
    }
    d.doc = "Resolve every held cap evidence reply with the given state";
    function m(e) {
      o("WAWebBBCapDiscoveryDebugHooks").setDebugClockOffsetMs(e);
    }
    m.doc = "Shift the cap discovery clock by the given milliseconds";
    function p() {
      o("WAWebBBCapDiscoveryDebugHooks").failNextEnqueue();
    }
    p.doc =
      "Save the next cap discovery NuxSync key locally and fail its enqueue";
    var _ = {
      bbCapDiscoveryFailNextEnqueue: p,
      bbCapDiscoveryResetKeys: u,
      bbCapDiscoveryResolvePendingCapReply: d,
      bbCapDiscoverySetCapReply: c,
      bbCapDiscoverySetClockOffset: m,
      bbCapDiscoveryState: s,
    };
    l.default = _;
  },
  98,
);
