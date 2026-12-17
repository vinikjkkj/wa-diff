__d(
  "WAWebAeaOfflineResumeTiming",
  [
    "WAWebAeaAccountState",
    "WAWebAeaRollout",
    "WAWebODS",
    "WAWebWamOfflineResumeReporter",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
        [100, "lt100ms"],
        [1e3, "100ms_1s"],
        [5e3, "1s_5s"],
        [2e4, "5s_20s"],
      ],
      s = {
        lt100ms: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.open_gossip_age_lower_bound.lt100ms",
          );
        },
        "100ms_1s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.open_gossip_age_lower_bound.100ms_1s",
          );
        },
        "1s_5s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.open_gossip_age_lower_bound.1s_5s",
          );
        },
        "5s_20s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.open_gossip_age_lower_bound.5s_20s",
          );
        },
        ge20s: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.open_gossip_age_lower_bound.ge20s",
          );
        },
      },
      u = {
        lt100ms: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_gossip.lt100ms",
          );
        },
        "100ms_1s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_gossip.100ms_1s",
          );
        },
        "1s_5s": function () {
          return r("WAWebODS").incr("web.aea.offline_timing.max_gossip.1s_5s");
        },
        "5s_20s": function () {
          return r("WAWebODS").incr("web.aea.offline_timing.max_gossip.5s_20s");
        },
        ge20s: function () {
          return r("WAWebODS").incr("web.aea.offline_timing.max_gossip.ge20s");
        },
      },
      c = {
        lt100ms: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_business_read.lt100ms",
          );
        },
        "100ms_1s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_business_read.100ms_1s",
          );
        },
        "1s_5s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_business_read.1s_5s",
          );
        },
        "5s_20s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_business_read.5s_20s",
          );
        },
        ge20s: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_business_read.ge20s",
          );
        },
      },
      d = {
        lt100ms: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_device_read.lt100ms",
          );
        },
        "100ms_1s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_device_read.100ms_1s",
          );
        },
        "1s_5s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_device_read.1s_5s",
          );
        },
        "5s_20s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_device_read.5s_20s",
          );
        },
        ge20s: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_device_read.ge20s",
          );
        },
      },
      m = {
        lt100ms: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_thread_state_read.lt100ms",
          );
        },
        "100ms_1s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_thread_state_read.100ms_1s",
          );
        },
        "1s_5s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_thread_state_read.1s_5s",
          );
        },
        "5s_20s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_thread_state_read.5s_20s",
          );
        },
        ge20s: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.max_thread_state_read.ge20s",
          );
        },
      },
      p = {
        lt100ms: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.gossip_residual.lt100ms",
          );
        },
        "100ms_1s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.gossip_residual.100ms_1s",
          );
        },
        "1s_5s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.gossip_residual.1s_5s",
          );
        },
        "5s_20s": function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.gossip_residual.5s_20s",
          );
        },
        ge20s: function () {
          return r("WAWebODS").incr(
            "web.aea.offline_timing.gossip_residual.ge20s",
          );
        },
      },
      _ = 100,
      f = Math.random() * _ < r("justknobx")._("4070"),
      g = null;
    function h(e, t) {
      if ((t === void 0 && (t = "gossip"), !e || !f)) return null;
      var n = o("WAWebWamOfflineResumeReporter").OfflineResumeReporter
          .offlineSessionId,
        r = g;
      if (
        ((r == null || r.offlineSessionId !== n) && ((r = k(n)), (g = r)),
        r.isComplete)
      )
        return null;
      r.pendingWaitCount++;
      var a = {
        offlineSessionId: n,
        startMs: self.performance.now(),
        isPart: !1,
        wait: t,
      };
      return (r.openTimers.add(a), a);
    }
    function y(e) {
      return e == null || E(e.offlineSessionId) == null
        ? null
        : {
            offlineSessionId: e.offlineSessionId,
            startMs: self.performance.now(),
            isPart: !0,
          };
    }
    function C(e, t) {
      var n = E(t == null ? void 0 : t.offlineSessionId);
      if (!(n == null || t == null)) {
        var r = self.performance.now() - t.startMs;
        if (
          ((n.waitMs[e] += r),
          t.isPart || (n.pendingWaitCount--, n.openTimers.delete(t)),
          t.wait === "gossip")
        ) {
          var o;
          n.maxMs.gossip = Math.max((o = n.maxMs.gossip) != null ? o : 0, r);
        }
        e === "gossip" && n.checkedMessageCount++;
      }
    }
    function b(e, t) {
      var n = E(e == null ? void 0 : e.offlineSessionId);
      n != null &&
        t === o("WAWebAeaAccountState").AeaAccountState.NOT_SET &&
        n.firstStateCount++;
    }
    function v(e, t, n) {
      var r = y(t);
      return r == null
        ? n()
        : n().finally(function () {
            var t = E(r.offlineSessionId);
            if (t != null) {
              var n,
                o = self.performance.now() - r.startMs;
              ((t.maxMs[e] = Math.max((n = t.maxMs[e]) != null ? n : 0, o)),
                e === "threadStateRead" && (t.threadStateReadMs += o));
            }
          });
    }
    function S(e) {
      var t = E(e.offlineSessionId);
      if (
        !(t == null || !o("WAWebAeaRollout").isAeaMonitoringEnabled()) &&
        ((t.isComplete = !0), R(t), !(t.pendingWaitCount > 0))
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
    function R(e) {
      var t = self.performance.now(),
        n = Array.from(e.openTimers),
        o = n
          .filter(function (e) {
            return e.wait === "gossip";
          })
          .map(function (e) {
            return e.startMs;
          });
      (r("WAWebODS").incr("web.aea.offline_timing.resume.seen"),
        o.length > 0 &&
          (r("WAWebODS").incr(
            "web.aea.offline_timing.resume.complete_with_inflight_gossip",
          ),
          L(s, t - Math.min.apply(Math, o))),
        n.some(function (e) {
          return e.wait === "identityBaseline";
        }) &&
          r("WAWebODS").incr(
            "web.aea.offline_timing.resume.complete_with_inflight_baseline",
          ));
      var a = e.maxMs,
        i = e.waitMs;
      (L(u, a.gossip),
        L(c, a.businessRead),
        L(d, a.deviceRead),
        L(m, a.threadStateRead),
        e.pendingWaitCount === 0 &&
          e.checkedMessageCount > 0 &&
          L(
            p,
            i.gossip -
              i.gossipIdentity -
              i.gossipEligibility -
              e.threadStateReadMs -
              i.gossipWrite,
          ));
    }
    function L(t, n) {
      if (n != null) {
        var r,
          o = e.find(function (e) {
            var t = e[0];
            return n < t;
          });
        t[(r = o == null ? void 0 : o[1]) != null ? r : "ge20s"]();
      }
    }
    function E(e) {
      var t = g;
      return t != null &&
        !t.isComplete &&
        t.offlineSessionId === e &&
        e ===
          o("WAWebWamOfflineResumeReporter").OfflineResumeReporter
            .offlineSessionId
        ? t
        : null;
    }
    function k(e) {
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
        openTimers: new Set(),
        maxMs: {
          gossip: null,
          businessRead: null,
          deviceRead: null,
          threadStateRead: null,
        },
        threadStateReadMs: 0,
      };
    }
    ((l.startAeaOfflineTimer = h),
      (l.startAeaOfflineChildTimer = y),
      (l.stopAeaOfflineTimer = C),
      (l.countAeaOfflineStateWrite = b),
      (l.timeAeaOfflineRead = v),
      (l.addAeaOfflineResumeTiming = S));
  },
  98,
);
