__d(
  "WAWebAeaOfflineResumeTiming",
  [
    "WAWebAeaAccountState",
    "WAWebAeaRollout",
    "WAWebWamOfflineResumeReporter",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 100,
      s = Math.random() * e < r("justknobx")._("4070"),
      u = null;
    function c(e) {
      if (!e || !s) return null;
      var t = o("WAWebWamOfflineResumeReporter").OfflineResumeReporter
          .offlineSessionId,
        n = u;
      return (
        (n == null || n.offlineSessionId !== t) && ((n = g(t)), (u = n)),
        n.isComplete
          ? null
          : (n.pendingWaitCount++,
            {
              offlineSessionId: t,
              startMs: self.performance.now(),
              isPart: !1,
            })
      );
    }
    function d(e) {
      return e == null || f(e.offlineSessionId) == null
        ? null
        : {
            offlineSessionId: e.offlineSessionId,
            startMs: self.performance.now(),
            isPart: !0,
          };
    }
    function m(e, t) {
      var n = f(t == null ? void 0 : t.offlineSessionId);
      n == null ||
        t == null ||
        ((n.waitMs[e] += self.performance.now() - t.startMs),
        t.isPart || n.pendingWaitCount--,
        e === "gossip" && n.checkedMessageCount++);
    }
    function p(e, t) {
      var n = f(e == null ? void 0 : e.offlineSessionId);
      n != null &&
        t === o("WAWebAeaAccountState").AeaAccountState.NOT_SET &&
        n.firstStateCount++;
    }
    function _(e) {
      var t = f(e.offlineSessionId);
      if (
        !(t == null || !o("WAWebAeaRollout").isAeaMonitoringEnabled()) &&
        ((t.isComplete = !0), !(t.pendingWaitCount > 0))
      ) {
        var n = t.waitMs;
        ((e.aeaOfflineGossipT = Math.round(n.gossip)),
          (e.aeaOfflineGossipIdentityT = Math.round(n.gossipIdentity)),
          (e.aeaOfflineGossipEligibilityT = Math.round(n.gossipEligibility)),
          (e.aeaOfflineGossipWriteT = Math.round(n.gossipWrite)),
          (e.aeaOfflineIdentityBaselineT = Math.round(n.identityBaseline)),
          (e.aeaOfflineCheckedMessageCount = t.checkedMessageCount),
          (e.aeaOfflineFirstStateCount = t.firstStateCount));
      }
    }
    function f(e) {
      var t = u;
      return t != null &&
        !t.isComplete &&
        t.offlineSessionId === e &&
        e ===
          o("WAWebWamOfflineResumeReporter").OfflineResumeReporter
            .offlineSessionId
        ? t
        : null;
    }
    function g(e) {
      return {
        offlineSessionId: e,
        isComplete: !1,
        waitMs: {
          gossip: 0,
          gossipIdentity: 0,
          gossipEligibility: 0,
          gossipWrite: 0,
          identityBaseline: 0,
        },
        checkedMessageCount: 0,
        firstStateCount: 0,
        pendingWaitCount: 0,
      };
    }
    ((l.startAeaOfflineTimer = c),
      (l.startAeaOfflineChildTimer = d),
      (l.stopAeaOfflineTimer = m),
      (l.countAeaOfflineStateWrite = p),
      (l.addAeaOfflineResumeTiming = _));
  },
  98,
);
