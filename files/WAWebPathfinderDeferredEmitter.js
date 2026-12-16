__d(
  "WAWebPathfinderDeferredEmitter",
  ["Promise", "WALogger", "WAWebODS", "err", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 20,
      d = "web.pathfinder.deferred_row_drop",
      m = 3e4,
      p = 6e4,
      _ = 6e5;
    function f(t, a, i, l) {
      l === void 0 && (l = c);
      var d = null,
        f = [],
        C = !1,
        b = 0,
        v = 0,
        S = !1,
        R = 0,
        L = p,
        E = new Set();
      function k(t, n, a) {
        if (!(!C || t !== b)) {
          C = !1;
          var l = f.length;
          ((f = []),
            (v += l),
            T(),
            (R = self.performance.now() + L),
            (L = Math.min(L * 2, _)),
            !E.has(n) &&
              (E.add(n),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[pathfinder] emitter not loaded (",
                      "): ",
                      " rows dropped",
                    ])),
                  n,
                  l,
                )
                .catching(r("getErrorSafe")(a))
                .sendLogs(i)));
        }
      }
      function I() {
        C = !0;
        var e = ++b;
        try {
          var r = self.setTimeout(function () {
            k(e, "timeout", g());
          }, m);
          (u || (u = n("Promise")))
            .resolve()
            .then(function () {
              return t.load();
            })
            .then(
              function (t) {
                (self.clearTimeout(r), (d = t), e === b && (C = !1));
                var n = f;
                f = [];
                for (var o of n) a(t, o);
                T();
              },
              function (t) {
                (self.clearTimeout(r), k(e, "load", t));
              },
            );
        } catch (t) {
          k(e, "load", t);
        }
      }
      function T() {
        if (v !== 0) {
          var e = v;
          ((v = 0), h(e));
        }
      }
      function D() {
        if ((v++, !S)) {
          S = !0;
          try {
            self.addEventListener("pagehide", T);
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] dropped rows not reported on page close",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }
        }
      }
      return function (e) {
        if (d != null) {
          a(d, e);
          return;
        }
        var n = y(t);
        if (n != null) {
          ((d = n), a(n, e));
          return;
        }
        if (f.length >= l) {
          D();
          return;
        }
        if (!C && R > 0 && self.performance.now() < R) {
          D();
          return;
        }
        (f.push(e), C || I());
      };
    }
    function g() {
      var e = r("err")("[pathfinder] emitter load timed out after %s ms", m);
      return ((e.type = "warn"), e);
    }
    function h(e) {
      try {
        r("WAWebODS").incr("web.pathfinder.deferred_row_drop", e);
      } catch (e) {}
    }
    function y(e) {
      try {
        return e.getModuleIfRequired();
      } catch (e) {
        return null;
      }
    }
    ((l.PATHFINDER_DEFERRED_ROW_DROP_ODS_KEY = d),
      (l.createPathfinderDeferredEmitter = f));
  },
  98,
);
