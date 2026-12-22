__d(
  "WAWebOfflineBacklogHold",
  ["WALogger", "WAResolvable", "err"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 3e4,
      c = 1e3,
      d = null,
      m = null,
      p = 0;
    function _() {
      var e,
        t,
        n = d;
      (n != null && self.clearTimeout(n.timeoutId),
        (d = {
          released:
            (e = n == null ? void 0 : n.released) != null
              ? e
              : new (o("WAResolvable").Resolvable)(),
          startedAt:
            (t = n == null ? void 0 : n.startedAt) != null ? t : Date.now(),
          timeoutId: self.setTimeout(function () {
            return f("timeout");
          }, u),
        }));
    }
    function f(t) {
      var n = d;
      n != null &&
        ((d = null),
        self.clearTimeout(n.timeoutId),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[offline-resume][primary-snapshot] released the offline backlog after ",
              "ms: ",
              "",
            ])),
          Date.now() - n.startedAt,
          t,
        ),
        n.released.resolve());
    }
    function g() {
      var e, t;
      return (e = (t = d) == null ? void 0 : t.released.promise) != null
        ? e
        : Promise.resolve();
    }
    function h(e) {
      if (m != null || !Number.isFinite(e) || e <= 0 || e > u) return null;
      var t = globalThis.performance.now() + e,
        n = new (o("WAResolvable").Resolvable)(),
        a = new AbortController(),
        i = a.signal,
        l = !1,
        s = {
          released: new (o("WAResolvable").Resolvable)(),
          onDrained: function () {
            return n.resolve(_());
          },
        },
        d = self.setTimeout(g, e);
      ((m = s), p === 0 && s.onDrained());
      function _() {
        return m === s && !i.aborted && globalThis.performance.now() < t;
      }
      function f() {
        if (!_() || p !== 0)
          throw r("err")(
            "Legacy offline backlog hold has not drained or has ended",
          );
      }
      function g() {
        m !== s ||
          i.aborted ||
          (self.clearTimeout(d),
          n.resolve(!1),
          a.abort(),
          l ? (d = self.setTimeout(h, c)) : h());
      }
      function h() {
        i.aborted && m === s && (self.clearTimeout(d), y(s, l));
      }
      async function C(e) {
        if ((f(), l))
          throw r("err")(
            "Legacy offline backlog hold already has an active write",
          );
        l = !0;
        try {
          return await e(i, f);
        } finally {
          ((l = !1), h());
        }
      }
      return {
        drained: n.promise,
        signal: i,
        assertCanCommit: f,
        runWithCommitFence: C,
        release: g,
      };
    }
    function y(e, t) {
      ((m = null),
        e.released.resolve(),
        t &&
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume] forced release of the legacy backlog while storage was pending",
                ])),
            )
            .sendLogs("legacy-offline-backlog-forced-release"));
    }
    function C() {
      var e, t, n;
      return (e = (t = m) == null ? void 0 : t.released.promise) != null
        ? e
        : (n = d) == null
          ? void 0
          : n.released.promise;
    }
    function b() {
      p++;
    }
    function v() {
      if ((p--, p === 0)) {
        var e;
        (e = m) == null || e.onDrained();
      }
    }
    ((l.holdOfflineBacklog = _),
      (l.releaseOfflineBacklog = f),
      (l.waitForOfflineBacklogRelease = g),
      (l.tryHoldLegacyOfflineBacklog = h),
      (l.getLegacyOfflineBacklogRelease = C),
      (l.startLegacyOfflineBacklogAction = b),
      (l.finishLegacyOfflineBacklogAction = v));
  },
  98,
);
