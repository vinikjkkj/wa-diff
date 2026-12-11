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
      var d = [],
        f = !1,
        C = 0,
        b = 0,
        v = !1,
        S = 0,
        R = p,
        L = new Set();
      function E(t, n, a) {
        if (!(!f || t !== C)) {
          f = !1;
          var l = d.length;
          ((d = []),
            (b += l),
            I(),
            (S = self.performance.now() + R),
            (R = Math.min(R * 2, _)),
            !L.has(n) &&
              (L.add(n),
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
      function k() {
        f = !0;
        var e = ++C;
        try {
          var r = self.setTimeout(function () {
            E(e, "timeout", g());
          }, m);
          (u || (u = n("Promise")))
            .resolve()
            .then(function () {
              return t.load();
            })
            .then(
              function (t) {
                (self.clearTimeout(r), e === C && (f = !1), (R = p), (S = 0));
                var n = d;
                d = [];
                for (var o of n) a(t, o);
                I();
              },
              function (t) {
                (self.clearTimeout(r), E(e, "load", t));
              },
            );
        } catch (t) {
          E(e, "load", t);
        }
      }
      function I() {
        if (b !== 0) {
          var e = b;
          ((b = 0), h(e));
        }
      }
      function T() {
        if ((b++, !v)) {
          v = !0;
          try {
            self.addEventListener("pagehide", I);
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
        var n = y(t);
        if (n != null) {
          a(n, e);
          return;
        }
        if (d.length >= l) {
          T();
          return;
        }
        if (!f && S > 0 && self.performance.now() < S) {
          T();
          return;
        }
        (d.push(e), f || k());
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
        return e.getModuleIfRequireable();
      } catch (e) {
        return null;
      }
    }
    ((l.PATHFINDER_DEFERRED_ROW_DROP_ODS_KEY = d),
      (l.createPathfinderDeferredEmitter = f));
  },
  98,
);
