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
    var e = 4096,
      s = 300 * 1e3,
      u = 0.1,
      c = h(),
      d = c.decryptStart,
      m = c.decrypted,
      p = c.processingFailed,
      _ = c.staged,
      f = c.classify,
      g = c.reset;
    function h() {
      var t, n, r, a, i, l, c, d, m;
      function p(e) {
        var o, s, p;
        return (
          (o = m) == null || o.cancel(),
          (t = (s = e.isSampled) != null ? s : Math.random() < u),
          (n =
            (p = e.now) != null
              ? p
              : function () {
                  return globalThis.performance.now();
                }),
          (r = null),
          (a = new WeakMap()),
          (i = new Map()),
          (l = 1),
          (d = null),
          (m = null),
          (c = n()),
          function () {
            return i.size;
          }
        );
      }
      function _() {
        return (r != null || (r = t && y()), r);
      }
      function f(e) {
        for (var t of i) {
          var n = t[0],
            r = t[1];
          if (e - r.registeredAtMs < s) break;
          i.delete(n);
        }
      }
      function g() {
        return i.size === 0 ? !1 : (f(n()), !0);
      }
      function h(e) {
        var t = i.values().next().value;
        if (t == null) {
          var n;
          (n = m) == null || n.cancel();
          return;
        }
        (m != null || (m = new (o("WAShiftTimer").ShiftTimer)(v)),
          m.onOrBefore(Math.max(0, t.registeredAtMs + s - e)));
      }
      function v() {
        var e = null;
        try {
          ((e = n()), f(e), h(e));
        } catch (t) {
          (i.clear(), (d = e != null ? e : 1 / 0));
        }
      }
      return (
        p({}),
        {
          reset: p,
          decryptStart: function (t) {
            b(void 0, function () {
              _() && !a.has(t) && a.set(t, l++);
            });
          },
          decrypted: function (r, l, s, u) {
            b(void 0, function () {
              var t = a.get(r);
              if (
                !(
                  t == null ||
                  s !== l.length - 1 ||
                  l.some(function (e) {
                    return e.hideFail;
                  })
                )
              ) {
                var c = n();
                f(c);
                var m = (
                  u != null
                    ? u
                    : o("WAWebMsgProcessingApiUtils").messageInfoToKey(r)
                ).toString();
                if (!i.has(m)) {
                  i.set(m, {
                    registeredAtMs: c,
                    state: o("WAWebWamEnumDuplicateOriginalStateType")
                      .DUPLICATE_ORIGINAL_STATE_TYPE
                      .EARLIER_COPY_IN_FLIGHT_UNSTAGED,
                    token: t,
                  });
                  var p = i.keys().next().value;
                  (i.size > e && p != null && (i.delete(p), (d = c)),
                    i.size === 1 && h(c));
                }
              }
            });
          },
          processingFailed: function (t) {
            b(void 0, function () {
              var e = a.get(t);
              if (!(e == null || !g())) {
                var n = i.get(
                  o("WAWebMsgProcessingApiUtils")
                    .messageInfoToKey(t)
                    .toString(),
                );
                (n == null ? void 0 : n.token) === e &&
                  C(
                    n,
                    o("WAWebWamEnumDuplicateOriginalStateType")
                      .DUPLICATE_ORIGINAL_STATE_TYPE.EARLIER_COPY_FAILED,
                  );
              }
            });
          },
          staged: function (t) {
            b(void 0, function () {
              if (g())
                for (var e of t) {
                  var n = e.msg;
                  n != null &&
                    C(
                      i.get(n.id.toString()),
                      o("WAWebWamEnumDuplicateOriginalStateType")
                        .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN,
                    );
                }
            });
          },
          classify: function (r) {
            return b(
              o("WAWebWamEnumDuplicateOriginalStateType")
                .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN,
              function () {
                if (!y())
                  return o("WAWebWamEnumDuplicateOriginalStateType")
                    .DUPLICATE_ORIGINAL_STATE_TYPE.UNSUPPORTED_REALM;
                if (!t)
                  return o("WAWebWamEnumDuplicateOriginalStateType")
                    .DUPLICATE_ORIGINAL_STATE_TYPE.NOT_SAMPLED;
                if (r.hasHideFailEnc)
                  return o("WAWebWamEnumDuplicateOriginalStateType")
                    .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN;
                var e = n();
                f(e);
                var l = i.get(
                  o("WAWebMsgProcessingApiUtils")
                    .messageInfoToKey(r.msgInfo)
                    .toString(),
                );
                if (l == null)
                  return d != null && e - d < s
                    ? o("WAWebWamEnumDuplicateOriginalStateType")
                        .DUPLICATE_ORIGINAL_STATE_TYPE.CENSORED_EVICTION
                    : e - c < s
                      ? o("WAWebWamEnumDuplicateOriginalStateType")
                          .DUPLICATE_ORIGINAL_STATE_TYPE.CENSORED_WARMUP
                      : o("WAWebWamEnumDuplicateOriginalStateType")
                          .DUPLICATE_ORIGINAL_STATE_TYPE.NONE_SEEN;
                var u = a.get(r.msgInfo);
                return u == null || l.token >= u
                  ? o("WAWebWamEnumDuplicateOriginalStateType")
                      .DUPLICATE_ORIGINAL_STATE_TYPE.UNKNOWN
                  : l.state;
              },
            );
          },
        }
      );
    }
    function y() {
      return (
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        !o("WAWebCommsGating").isCommsInWorker()
      );
    }
    function C(e, t) {
      e != null &&
        e.state ===
          o("WAWebWamEnumDuplicateOriginalStateType")
            .DUPLICATE_ORIGINAL_STATE_TYPE.EARLIER_COPY_IN_FLIGHT_UNSTAGED &&
        (e.state = t);
    }
    function b(e, t) {
      try {
        return t();
      } catch (t) {
        return e;
      }
    }
    ((l.noteDuplicateOriginalDecryptStart = d),
      (l.noteDuplicateOriginalDecrypted = m),
      (l.noteDuplicateOriginalProcessingFailed = p),
      (l.noteDuplicateOriginalStaged = _),
      (l.classifyDuplicateOriginal = f),
      (l.resetDuplicateOriginalRegistryForTest = g));
  },
  98,
);
