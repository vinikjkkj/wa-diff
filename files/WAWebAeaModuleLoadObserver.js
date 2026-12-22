__d(
  "WAWebAeaModuleLoadObserver",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set(),
      u = null;
    function c() {
      return u != null;
    }
    function d(e) {
      var t = s;
      if (((s = null), (u = e), t != null)) for (var n of t) p(n);
    }
    function m(e, t) {
      var n;
      return function () {
        if (n !== void 0) return n;
        var r = t();
        return ((n = r), r == null && p(e), r);
      };
    }
    function p(t) {
      if (s != null) {
        s.add(t);
        return;
      }
      try {
        var n;
        (n = u) == null || n[t]();
      } catch (n) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] control module initialization failed: ",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(n))
          .sendLogs("aea-control-module-load-fail");
      }
    }
    ((l.isAeaPageLoadProbeRegistered = c),
      (l.registerAeaPageLoaders = d),
      (l.lazyAeaModule = m));
  },
  98,
);
