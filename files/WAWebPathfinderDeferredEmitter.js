__d(
  "WAWebPathfinderDeferredEmitter",
  [
    "Promise",
    "WALogger",
    "WAWebODS",
    "WAWebPageHideCallbacks",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 20,
      c = "web.pathfinder.deferred_row_drop",
      d = 3e4,
      m = 6e4,
      p = 6e5;
    function _(t, a, i, l) {
      l === void 0 && (l = u);
      var c = null,
        _ = [],
        y = !1,
        C = 0,
        b = 0,
        v = !1,
        S = 0,
        R = m,
        L = new Set();
      function E(t, n, a) {
        if (!(!y || t !== C)) {
          y = !1;
          var l = _.length;
          ((_ = []),
            (b += l),
            I(),
            (S = self.performance.now() + R),
            (R = Math.min(R * 2, p)),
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
        y = !0;
        var e = ++C;
        try {
          var r = self.setTimeout(function () {
            E(e, "timeout", f());
          }, d);
          (s || (s = n("Promise")))
            .resolve()
            .then(function () {
              return t.load();
            })
            .then(
              function (t) {
                (self.clearTimeout(r), (c = t), e === C && (y = !1));
                var n = _;
                _ = [];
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
          ((b = 0), g(e));
        }
      }
      function T() {
        (b++,
          !v && ((v = !0), o("WAWebPageHideCallbacks").addPageHideCallback(I)));
      }
      return function (e) {
        if (c != null) {
          a(c, e);
          return;
        }
        var n = h(t);
        if (n != null) {
          ((c = n), a(n, e));
          return;
        }
        if (_.length >= l) {
          T();
          return;
        }
        if (!y && S > 0 && self.performance.now() < S) {
          T();
          return;
        }
        (_.push(e), y || k());
      };
    }
    function f() {
      var e = r("err")("[pathfinder] emitter load timed out after %s ms", d);
      return ((e.type = "warn"), e);
    }
    function g(e) {
      try {
        r("WAWebODS").incr("web.pathfinder.deferred_row_drop", e);
      } catch (e) {}
    }
    function h(e) {
      try {
        return e.getModuleIfRequired();
      } catch (e) {
        return null;
      }
    }
    ((l.PATHFINDER_DEFERRED_ROW_DROP_ODS_KEY = c),
      (l.createPathfinderDeferredEmitter = _));
  },
  98,
);
