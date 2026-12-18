__d(
  "WAWebPathfinderHeldBackToast",
  [
    "WAWebPathfinderHeldBackSurface",
    "WDSPresentationObservers",
    "WDSToastContainerID",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "toast-body",
      s = '[data-testid="' + e + '"], [role="status"]',
      u = 250,
      c = 800,
      d = 3e4 + u,
      m = 6e4;
    function p(e, t) {
      v();
      var n = C(),
        a = document.getElementById(r("WDSToastContainerID")) != null;
      (o("WAWebPathfinderHeldBackSurface").openHeldBack(e, t),
        k(n, a ? d : null));
    }
    var _ = !1,
      f = function (t) {
        this.shownUpTo = t;
      },
      g = new WeakMap(),
      h = 0;
    function y(e) {
      e.forEach(function (e) {
        g.has(e) || ((h += 1), g.set(e, h));
      });
    }
    function C() {
      return (y(I()), h);
    }
    function b(e, t) {
      var n = g.get(e);
      return n != null && n <= t;
    }
    function v() {
      _ ||
        ((_ = !0),
        o("WDSPresentationObservers").registerWDSPresentationObserver({
          captureContext: function () {
            return o(
              "WAWebPathfinderHeldBackSurface",
            ).captureHeldBackSurface() == null
              ? null
              : new f(C());
          },
          combineContexts: E,
          onEvent: function (t) {
            if (t.kind === "toast_presented") {
              var e = t.context;
              e instanceof f && (L(e.shownUpTo), k(e.shownUpTo, 0));
            }
          },
        }));
    }
    var S = new WeakSet(),
      R = new WeakSet();
    function L(e) {
      var t = I();
      (y(t),
        t
          .filter(function (t) {
            return !b(t, e) && !R.has(t);
          })
          .forEach(function (e) {
            (S.add(e),
              o("WAWebPathfinderHeldBackSurface").holdBackTapsInside(e));
          }));
    }
    function E(e, t) {
      return e instanceof f
        ? t instanceof f
          ? new f(Math.min(e.shownUpTo, t.shownUpTo))
          : e
        : t instanceof f
          ? t
          : null;
    }
    function k(t, n) {
      var r = o("WAWebPathfinderHeldBackSurface").holdBackTapsOn(e),
        a = Date.now(),
        i = new Set(),
        l = null,
        s = !1,
        d = window.setInterval(function () {
          var e = !0,
            t = !1;
          try {
            e = f(Date.now());
          } catch (e) {
            t = !0;
          } finally {
            t ? h() || window.clearInterval(d) : e && C();
          }
        }, u),
        p = window.setTimeout(C, m + u);
      function _() {
        var e = I();
        return (
          y(e),
          e.forEach(function (e) {
            (R.add(e), b(e, t) || i.add(e));
          }),
          e
        );
      }
      function f(e) {
        var t = _();
        return e - a >= m
          ? !0
          : t.some(function (e) {
                return i.has(e) && g(e);
              })
            ? ((l = null), !1)
            : n == null || i.size === 0 || e - a < n
              ? !1
              : (l != null || (l = e), e - l >= c);
      }
      function g(t) {
        return s || S.has(t) || t.getAttribute("data-testid") === e;
      }
      function h() {
        s = !0;
        try {
          return (
            I().forEach(function (e) {
              return i.add(e);
            }),
            !0
          );
        } catch (e) {
          return !1;
        }
      }
      function C() {
        (window.clearInterval(d), window.clearTimeout(p));
        try {
          try {
            _();
          } catch (e) {}
          i.forEach(function (e) {
            e.isConnected &&
              g(e) &&
              o("WAWebPathfinderHeldBackSurface").holdBackTapsInside(e);
          });
        } finally {
          r();
        }
      }
    }
    function I() {
      return Array.from(T()).filter(function (e) {
        return e instanceof HTMLElement;
      });
    }
    function T() {
      var e = document.getElementById(r("WDSToastContainerID"));
      return e == null ? [] : e.querySelectorAll(s);
    }
    l.openHeldBackToast = p;
  },
  98,
);
