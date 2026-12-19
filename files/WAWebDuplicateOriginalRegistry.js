__d(
  "WAWebDuplicateOriginalRegistry",
  [
    "WAShiftTimer",
    "WAWebCommsGating",
    "WAWebMsgProcessingApiUtils",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebWamEnumDuplicateOriginalStateType",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      e = t;
    }
    function u(t, n, r) {
      var o = e;
      o != null &&
        R(void 0, function () {
          p.isActive() && o(t, n, r);
        });
    }
    var c = 4096,
      d = 300 * 1e3,
      m = 0.1,
      p = b(),
      _ = p.decryptStart,
      f = p.decrypted,
      g = p.processingFailed,
      h = p.staged,
      y = p.classify,
      C = p.reset;
    function b() {
      var e, t, n, r, a, i, l, s, u;
      function p(o) {
        var c, d, p;
        return (
          (c = u) == null || c.cancel(),
          (e = (d = o.isSampled) != null ? d : Math.random() < m),
          (t =
            (p = o.now) != null
              ? p
              : function () {
                  return globalThis.performance.now();
                }),
          (n = null),
          (r = new WeakMap()),
          (a = new Map()),
          (i = 1),
          (s = null),
          (u = null),
          (l = t()),
          function () {
            return a.size;
          }
        );
      }
      function _() {
        return (n != null || (n = e && v()), n);
      }
      function f(e) {
        for (var t of a) {
          var n = t[0],
            r = t[1];
          if (e - r.registeredAtMs < d) break;
          a.delete(n);
        }
      }
      function g() {
        return a.size === 0 ? !1 : (f(t()), !0);
      }
      function h(e) {
        var t = a.values().next().value;
        if (t == null) {
          var n;
          (n = u) == null || n.cancel();
          return;
        }
        (u != null || (u = new (o("WAShiftTimer").ShiftTimer)(y)),
          u.onOrBefore(Math.max(0, t.registeredAtMs + d - e)));
      }
      function y() {
        var e = null;
        try {
          ((e = t()), f(e), h(e));
        } catch (t) {
          (a.clear(), (s = e != null ? e : 1 / 0));
        }
      }
      return (
        p({}),
        {
          reset: p,
          isActive: _,
          decryptStart: function (t) {
            R(void 0, function () {
              _() && !r.has(t) && r.set(t, i++);
            });
          },
          decrypted: function (n, i, l, u) {
            R(void 0, function () {
              var e = r.get(n);
              if (
                !(
                  e == null ||
                  l !== i.length - 1 ||
                  i.some(function (e) {
                    return e.hideFail;
                  })
                )
              ) {
                var d = t();
                f(d);
                var m = (
                  u != null
                    ? u
                    : o("WAWebMsgProcessingApiUtils").messageInfoToKey(n)
                ).toString();
                if (!a.has(m)) {
                  a.set(m, {
                    registeredAtMs: d,
                    state: o("WAWebWamEnumDuplicateOriginalStateType")
                      .DUPLICATE_ORIGINAL_STATE_TYPE
                      .EARLIER_COPY_IN_FLIGHT_UNSTAGED,
                    token: e,
                  });
                  var p = a.keys().next().value;
                  (a.size > c && p != null && (a.delete(p), (s = d)),
                    a.size === 1 && h(d));
                }
              }
            });
          },
          processingFailed: function (t) {
            R(void 0, function () {
              var e = r.get(t);
              if (!(e == null || !g())) {
                var n = a.get(
                  o("WAWebMsgProcessingApiUtils")
                    .messageInfoToKey(t)
                    .toString(),
                );
                (n == null ? void 0 : n.token) === e &&
                  S(
                    n,
                    o("WAWebWamEnumDuplicateOriginalStateType")
                      .DUPLICATE_ORIGINAL_STATE_TYPE.EARLIER_COPY_FAILED,
                  );
              }
            });
          },
          staged: function (t) {
            R(void 0, function () {
              if (g())
                for (var e of t) {
                  var n = e.msg;
                  n != null &&
                    S(
                      a.get(n.id.toString()),
                      o("WAWebWamEnumDuplicateOriginalStateType")
                        .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN,
                    );
                }
            });
          },
          classify: function (i) {
            return R(
              o("WAWebWamEnumDuplicateOriginalStateType")
                .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN,
              function () {
                if (!v())
                  return o("WAWebWamEnumDuplicateOriginalStateType")
                    .DUPLICATE_ORIGINAL_STATE_TYPE.UNSUPPORTED_REALM;
                if (!e)
                  return o("WAWebWamEnumDuplicateOriginalStateType")
                    .DUPLICATE_ORIGINAL_STATE_TYPE.NOT_SAMPLED;
                if (i.hasHideFailEnc)
                  return o("WAWebWamEnumDuplicateOriginalStateType")
                    .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN;
                var n = t();
                f(n);
                var u = a.get(
                  o("WAWebMsgProcessingApiUtils")
                    .messageInfoToKey(i.msgInfo)
                    .toString(),
                );
                if (u == null)
                  return s != null && n - s < d
                    ? o("WAWebWamEnumDuplicateOriginalStateType")
                        .DUPLICATE_ORIGINAL_STATE_TYPE.CENSORED_EVICTION
                    : n - l < d
                      ? o("WAWebWamEnumDuplicateOriginalStateType")
                          .DUPLICATE_ORIGINAL_STATE_TYPE.CENSORED_WARMUP
                      : o("WAWebWamEnumDuplicateOriginalStateType")
                          .DUPLICATE_ORIGINAL_STATE_TYPE.NONE_SEEN;
                var c = r.get(i.msgInfo);
                return c == null || u.token >= c
                  ? o("WAWebWamEnumDuplicateOriginalStateType")
                      .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN
                  : u.state;
              },
            );
          },
        }
      );
    }
    function v() {
      return (
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        !o("WAWebCommsGating").isCommsInWorker()
      );
    }
    function S(e, t) {
      e != null &&
        e.state ===
          o("WAWebWamEnumDuplicateOriginalStateType")
            .DUPLICATE_ORIGINAL_STATE_TYPE.EARLIER_COPY_IN_FLIGHT_UNSTAGED &&
        (e.state = t);
    }
    function R(e, t) {
      try {
        return t();
      } catch (t) {
        return e;
      }
    }
    ((l.setDuplicateDropObserver = s),
      (l.observeDuplicateDrop = u),
      (l.noteDuplicateOriginalDecryptStart = _),
      (l.noteDuplicateOriginalDecrypted = f),
      (l.noteDuplicateOriginalProcessingFailed = g),
      (l.noteDuplicateOriginalStaged = h),
      (l.classifyDuplicateOriginal = y),
      (l.resetDuplicateOriginalRegistryForTest = C));
  },
  98,
);
