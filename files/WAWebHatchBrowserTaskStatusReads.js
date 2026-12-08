__d(
  "WAWebHatchBrowserTaskStatusReads",
  [
    "JSResource",
    "WALogger",
    "WAWebHatchBrowserTaskCompletionSafety",
    "WAWebHatchBrowserTaskState",
    "WAWebHatchBrowserTaskTaps",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedAccountIdentity",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = u.useEffect,
      d = u.useState,
      m = r("JSResource")("WAWebHatchBrowserTaskStatusRead").__setRef(
        "WAWebHatchBrowserTaskStatusReads",
      ),
      p = 1,
      _ = 2,
      f = 6,
      g = new Map(),
      h = new Map(),
      y = new Map(),
      C = new Set(),
      b = new Map(),
      v = new Map(),
      S = new Map(),
      R = new Map(),
      L = new Map(),
      E = !1;
    function k(e, t) {
      $();
      var n = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        r = N(n, e),
        a = M(h, r);
      if (!(a.answered || a.queued || a.attempts >= _ || t())) {
        var i = y.get(r);
        if (i != null) {
          ((a.queued = !0),
            i.then(function (r) {
              ((a.queued = !1),
                r !== "ended" &&
                  o(
                    "WAWebHatchLinkedAccountEpoch",
                  ).getHatchLinkedAccountEpoch() === n &&
                  k(e, t));
            }));
          return;
        }
        (a.attempts++,
          x(e, n).then(function (e) {
            if (e === "aborted") {
              a.attempts--;
              return;
            }
            a.answered = e !== "retryable";
          }));
      }
    }
    function I(e, t) {
      var n = N(
          o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
          e,
        ),
        r = h.get(n);
      o("WAWebHatchBrowserTaskTaps").isHatchBrowserTaskTapped(e) &&
        !P(n) &&
        (r == null || (r.attempts === 0 && !r.answered && !r.queued)) &&
        k(e, t);
    }
    function T(e, t) {
      var n = d(0),
        r = n[0],
        a = n[1];
      (t != null && A(e, t),
        c(
          function () {
            return O(e, function () {
              return a(function (e) {
                return e + 1;
              });
            });
          },
          [e],
        ),
        c(
          function () {
            return t != null ? F(e, t) : void 0;
          },
          [t, e],
        ),
        c(function () {
          return o(
            "WAWebHatchLinkedAccountIdentity",
          ).subscribeToHatchLinkedAccountChange(function () {
            return a(function (e) {
              return e + 1;
            });
          });
        }, []));
      var i = function () {
        D(e);
      };
      return [r, i];
    }
    function D(e) {
      var t;
      $();
      var n = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        r = N(n, e),
        a = (t = g.get(r)) != null ? t : 0;
      C.has(r) ||
        y.has(r) ||
        a >= p ||
        P(r) ||
        (g.set(r, a + 1),
        x(e, n).then(function (t) {
          if (t === "aborted") {
            var n;
            (g.set(r, ((n = g.get(r)) != null ? n : 1) - 1), B(e));
          }
        }));
    }
    function x(e, t) {
      var n,
        r = N(t, e),
        a = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        i = new AbortController(),
        l = (n = L.get(a)) != null ? n : new Set();
      (L.set(a, l), l.add(i));
      var s = m
        .load()
        .then(function (n) {
          var o = n.readHatchBrowserTaskStatus;
          return o(e, {
            beforeApply: function (n) {
              (b.set(r, n), w(e, n));
            },
            epoch: t,
            signal: i.signal,
          });
        })
        .then(
          function (e) {
            return e;
          },
          function (e) {
            return i.signal.aborted ? "aborted" : (W(e), "retryable");
          },
        )
        .then(function (e) {
          if ((y.delete(r), l.delete(i), e === "aborted")) {
            var t;
            v.set(r, ((t = v.get(r)) != null ? t : 0) + 1);
          } else v.delete(r);
          return (e === "ended" && C.add(r), e);
        });
      return (y.set(r, s), s);
    }
    function $() {
      E ||
        ((E = !0),
        o(
          "WAWebHatchLinkedAccountIdentity",
        ).subscribeToHatchLinkedAccountChange(function () {
          (L.forEach(function (e) {
            return e.forEach(function (e) {
              return e.abort();
            });
          }),
            g.clear(),
            h.clear(),
            C.clear(),
            b.clear(),
            v.clear());
        }));
    }
    function P(e) {
      var t;
      return ((t = v.get(e)) != null ? t : 0) >= f;
    }
    function N(e, t) {
      return (
        e + ":" + o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(t)
      );
    }
    function M(e, t) {
      var n,
        r =
          (n = e.get(t)) != null
            ? n
            : { answered: !1, attempts: 0, queued: !1 };
      return (e.set(t, r), r);
    }
    function w(e, t) {
      var n;
      (n = S.get(o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e))) ==
        null ||
        n.forEach(function (e, n) {
          return o(
            "WAWebHatchBrowserTaskCompletionSafety",
          ).markBrowserTaskOccurrenceObserved(n, t);
        });
    }
    function A(e, t) {
      var n = b.get(
        N(o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(), e),
      );
      n != null &&
        o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).markBrowserTaskOccurrenceObserved(t, n);
    }
    function F(e, t) {
      var n,
        r,
        a = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        i = (n = S.get(a)) != null ? n : new Map();
      return (
        S.set(a, i),
        i.set(t, ((r = i.get(t)) != null ? r : 0) + 1),
        function () {
          var e,
            n = ((e = i.get(t)) != null ? e : 1) - 1;
          if (n > 0) {
            i.set(t, n);
            return;
          }
          (i.delete(t), i.size === 0 && S.get(a) === i && S.delete(a));
        }
      );
    }
    function O(e, t) {
      var n,
        r = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        a = (n = R.get(r)) != null ? n : new Set();
      return (
        R.set(r, a),
        a.add(t),
        function () {
          var e;
          (a.delete(t),
            !(a.size > 0) &&
              (R.delete(r),
              (e = L.get(r)) == null ||
                e.forEach(function (e) {
                  return e.abort();
                })));
        }
      );
    }
    function B(e) {
      var t;
      (t = R.get(o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e))) ==
        null ||
        t.forEach(function (e) {
          return e();
        });
    }
    function W(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-browser-task/status-read-failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("hatch-browser-task-status-read-failed");
    }
    ((l.readBrowserTaskStatusOnOpen = k),
      (l.readBrowserTaskStatusForEarlierOpen = I),
      (l.useVisibleBrowserTaskStatusRead = T));
  },
  98,
);
