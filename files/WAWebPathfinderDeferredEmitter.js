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
      m = 0.01,
      p = 6e4,
      _ = 6e5;
    function f(e, t, a, i) {
      i === void 0 && (i = u);
      var l = null,
        c = [],
        m = !1,
        f = 0,
        b = 0,
        R = !1,
        L = 0,
        E = p,
        k = 0,
        I = new Set();
      function T(e, t, n) {
        if (!(!m || e !== f)) {
          m = !1;
          var o = c.length;
          ((c = []),
            (b += o),
            $(),
            (L = self.performance.now() + E),
            (E = Math.min(E * 2, _)));
          var i = r("getErrorSafe")(n),
            l = C(t, i),
            s = y(t, l);
          I.has(s) || (I.add(s), h(t, o, i, l, a));
        }
      }
      function D(e) {
        var t = "unexpected-load";
        !I.has(t) && !C("load", e) && (I.add(t), h("load", 0, e, !1, a));
      }
      function x() {
        m = !0;
        var o = ++f;
        try {
          var a = self.setTimeout(function () {
            ((k = o), T(o, "timeout", g()));
          }, d);
          (s || (s = n("Promise")))
            .resolve()
            .then(function () {
              return e.load();
            })
            .then(
              function (e) {
                (self.clearTimeout(a), (l = e), o === f && (m = !1));
                var n = c;
                c = [];
                for (var r of n) t(e, r);
                $();
              },
              function (e) {
                if ((self.clearTimeout(a), o === k)) {
                  D(r("getErrorSafe")(e));
                  return;
                }
                T(o, "load", e);
              },
            );
        } catch (e) {
          T(o, "load", e);
        }
      }
      function $() {
        if (b !== 0) {
          var e = b;
          ((b = 0), v(e));
        }
      }
      function P() {
        (b++,
          !R && ((R = !0), o("WAWebPageHideCallbacks").addPageHideCallback($)));
      }
      return function (n) {
        if (l != null) {
          t(l, n);
          return;
        }
        var r = S(e);
        if (r != null) {
          ((l = r), t(r, n));
          return;
        }
        if (c.length >= i) {
          P();
          return;
        }
        if (!m && L > 0 && self.performance.now() < L) {
          P();
          return;
        }
        (c.push(n), m || x());
      };
    }
    function g() {
      var e = r("err")("[pathfinder] emitter load timed out after %s ms", d);
      return ((e.type = "warn"), e);
    }
    function h(t, n, r, a, i) {
      var l = o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[pathfinder] emitter not loaded (",
              "): ",
              " rows dropped",
            ])),
          t,
          n,
        )
        .catching(r);
      if (a) {
        l.sendLogs(i, {
          sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
          sampling: m,
        });
        return;
      }
      l.sendLogs(i);
    }
    function y(e, t) {
      return e === "timeout"
        ? "timeout"
        : t
          ? "expected-load"
          : "unexpected-load";
    }
    function C(e, t) {
      try {
        var n, r;
        if (e === "timeout") return !0;
        var o = t.metadata;
        if (
          t.type !== "warn" ||
          ((n = (r = t.opes_mids) == null ? void 0 : r.length) != null
            ? n
            : 0) > 0 ||
          typeof (o == null ? void 0 : o.getAll) != "function"
        )
          return !1;
        var a = b(o.getAll());
        return (
          a != null &&
          a.length > 0 &&
          a.every(function (e) {
            return e === "0";
          })
        );
      } catch (e) {
        return !1;
      }
    }
    function b(e) {
      if (!Array.isArray(e)) return null;
      var t = [];
      for (var n of e) {
        if (!Array.isArray(n)) return null;
        var r = n[0],
          o = n[1],
          a = n[2];
        if (r === "OPES" && o === "MID") return null;
        r === "OPES" && o === "ERROR_CODE" && t.push(a);
      }
      return t;
    }
    function v(e) {
      try {
        r("WAWebODS").incr("web.pathfinder.deferred_row_drop", e);
      } catch (e) {}
    }
    function S(e) {
      try {
        return e.getModuleIfRequired();
      } catch (e) {
        return null;
      }
    }
    ((l.PATHFINDER_DEFERRED_ROW_DROP_ODS_KEY = c),
      (l.createPathfinderDeferredEmitter = f));
  },
  98,
);
