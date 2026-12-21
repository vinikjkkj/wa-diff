__d(
  "WAWebAeaOfflineResumeTiming",
  [
    "WALogger",
    "WAWebAeaAccountState",
    "WAWebAeaRollout",
    "WAWebBulkMessageWriteTiming",
    "WAWebODS",
    "WAWebSignalSnapshotGeneration",
    "WAWebWamOfflineResumeReporter",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 50,
      u = [
        [
          0,
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.clear.all", e);
          },
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.writer.all", e);
          },
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.near50ms.all", e);
          },
        ],
        [
          100,
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.clear.ge100ms", e);
          },
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.writer.ge100ms", e);
          },
          function (e) {
            return r("WAWebODS").incr(
              "web.aea.thread_read.near50ms.ge100ms",
              e,
            );
          },
        ],
        [
          1e3,
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.clear.ge1s", e);
          },
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.writer.ge1s", e);
          },
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.near50ms.ge1s", e);
          },
        ],
        [
          5e3,
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.clear.ge5s", e);
          },
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.writer.ge5s", e);
          },
          function (e) {
            return r("WAWebODS").incr("web.aea.thread_read.near50ms.ge5s", e);
          },
        ],
      ],
      c = [
        [100, "lt100ms"],
        [1e3, "100ms_1s"],
        [5e3, "1s_5s"],
        [2e4, "5s_20s"],
      ],
      d = {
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
      m = {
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
      p = {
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
      _ = {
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
      f = {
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
      g = {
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
      h = 100,
      y = Math.random() * h < r("justknobx")._("4070"),
      C = null;
    function b(e, t) {
      if ((t === void 0 && (t = "gossip"), !e || !y)) return null;
      var n = o("WAWebWamOfflineResumeReporter").OfflineResumeReporter
          .offlineSessionId,
        r = C;
      if (
        ((r == null || r.offlineSessionId !== n) && ((r = N(n)), (C = r)),
        r.isComplete)
      )
        return null;
      r.pendingWaitCount++;
      var a = {
        offlineSessionId: n,
        startMs: self.performance.now(),
        isPart: !1,
        snapshotGeneration: o(
          "WAWebSignalSnapshotGeneration",
        ).getSignalSnapshotGeneration(),
        wait: t,
      };
      return (r.openTimers.add(a), a);
    }
    function v(e) {
      return e == null || P(e.offlineSessionId) == null
        ? null
        : {
            offlineSessionId: e.offlineSessionId,
            startMs: self.performance.now(),
            isPart: !0,
          };
    }
    function S(e, t) {
      var n = P(t == null ? void 0 : t.offlineSessionId);
      if (!(n == null || t == null)) {
        var r = self.performance.now() - t.startMs;
        if (
          ((n.waitMs[e] += r),
          t.isPart || (n.pendingWaitCount--, n.openTimers.delete(t)),
          t.wait === "gossip")
        ) {
          var o;
          ((n.maxMs.gossip = Math.max((o = n.maxMs.gossip) != null ? o : 0, r)),
            D(n, t));
        }
        e === "gossip" && n.checkedMessageCount++;
      }
    }
    function R(e, t) {
      var n = P(e == null ? void 0 : e.offlineSessionId);
      n != null &&
        t === o("WAWebAeaAccountState").AeaAccountState.NOT_SET &&
        n.firstStateCount++;
    }
    function L(e, t, n) {
      var r = v(t);
      if (r == null) return n();
      var a = o("WAWebBulkMessageWriteTiming").getPendingBulkMessageWrite();
      return n().finally(function () {
        var t = P(r.offlineSessionId);
        if (t != null) {
          var n,
            o = self.performance.now(),
            i = o - r.startMs;
          ((t.maxMs[e] = Math.max((n = t.maxMs[e]) != null ? n : 0, i)),
            e === "threadStateRead" &&
              ((t.threadStateReadMs += i), E(t.threadReads, a, i, o)));
        }
      });
    }
    function E(e, t, n, r) {
      var o = t == null ? void 0 : t.savedAtMs;
      for (var a of u) {
        var i,
          l = a[0],
          c = a[1],
          d = a[2],
          m = a[3];
        if (n < l) break;
        var p = t == null ? c : d;
        if (
          (e.set(p, ((i = e.get(p)) != null ? i : 0) + 1),
          o != null && r - o <= s)
        ) {
          var _;
          e.set(m, ((_ = e.get(m)) != null ? _ : 0) + 1);
        }
      }
    }
    function k(e) {
      var t = P(e.offlineSessionId);
      if (
        !(t == null || !o("WAWebAeaRollout").isAeaMonitoringEnabled()) &&
        (I(t), !(t.pendingWaitCount > 0))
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
    function I(t) {
      t.isComplete = !0;
      try {
        T(t);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "AEA offline timing counters unavailable",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    function T(e) {
      var t = self.performance.now(),
        n = Array.from(e.openTimers),
        o = n
          .filter(function (e) {
            return e.wait === "gossip";
          })
          .map(function (t) {
            return (D(e, t), t.startMs);
          });
      (r("WAWebODS").incr("web.aea.offline_timing.resume.seen"),
        x(e.checkedMessageCount + o.length, e.gossipWaitsWithSnapshot),
        o.length > 0 &&
          (r("WAWebODS").incr(
            "web.aea.offline_timing.resume.complete_with_inflight_gossip",
          ),
          $(d, t - Math.min.apply(Math, o))),
        n.some(function (e) {
          return e.wait === "identityBaseline";
        }) &&
          r("WAWebODS").incr(
            "web.aea.offline_timing.resume.complete_with_inflight_baseline",
          ));
      var a = e.maxMs,
        i = e.waitMs;
      ($(m, a.gossip),
        $(p, a.businessRead),
        $(_, a.deviceRead),
        $(f, a.threadStateRead),
        e.threadReads.forEach(function (e, t) {
          return t(e);
        }),
        e.pendingWaitCount === 0 &&
          e.checkedMessageCount > 0 &&
          $(
            g,
            i.gossip -
              i.gossipIdentity -
              i.gossipEligibility -
              e.threadStateReadMs -
              i.gossipWrite,
          ));
    }
    function D(e, t) {
      t.snapshotGeneration !==
        o("WAWebSignalSnapshotGeneration").getSignalSnapshotGeneration() &&
        e.gossipWaitsWithSnapshot++;
    }
    function x(e, t) {
      (e > 0 &&
        (r("WAWebODS").incr("web.aea.offline_timing.gossip_wait", e),
        r("WAWebODS").incr("web.aea.offline_timing.resume.with_gossip")),
        t > 0 &&
          (r("WAWebODS").incr(
            "web.aea.offline_timing.gossip_wait_with_snapshot",
            t,
          ),
          r("WAWebODS").incr(
            "web.aea.offline_timing.resume.with_gossip_snapshot",
          )));
    }
    function $(e, t) {
      if (t != null) {
        var n,
          r = c.find(function (e) {
            var n = e[0];
            return t < n;
          });
        e[(n = r == null ? void 0 : r[1]) != null ? n : "ge20s"]();
      }
    }
    function P(e) {
      var t = C;
      return t != null &&
        !t.isComplete &&
        t.offlineSessionId === e &&
        e ===
          o("WAWebWamOfflineResumeReporter").OfflineResumeReporter
            .offlineSessionId
        ? t
        : null;
    }
    function N(e) {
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
        gossipWaitsWithSnapshot: 0,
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
        threadReads: new Map(),
      };
    }
    ((l.isPageLoadTimed = y),
      (l.startAeaOfflineTimer = b),
      (l.startAeaOfflineChildTimer = v),
      (l.stopAeaOfflineTimer = S),
      (l.countAeaOfflineStateWrite = R),
      (l.timeAeaOfflineRead = L),
      (l.addAeaOfflineResumeTiming = k));
  },
  98,
);
