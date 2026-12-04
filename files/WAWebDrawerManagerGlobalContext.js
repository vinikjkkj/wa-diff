__d(
  "WAWebDrawerManagerGlobalContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = new Map();
    function c(e, t) {
      return u.has(e) ? !1 : (u.set(e, t), !0);
    }
    function d(e) {
      if (e != null) {
        var t = u.get(e);
        (u.delete(e), t == null || t());
      }
    }
    var m = null,
      p = null,
      _ = null,
      f = null,
      g = { left: null, right: null, mid: null, fullscreen: null },
      h = new Set();
    function y(e) {
      return (
        h.add(e),
        function () {
          h.delete(e);
        }
      );
    }
    function C() {
      return g;
    }
    function b() {
      if (
        !(m === g.left && p === g.right && _ === g.mid && f === g.fullscreen)
      ) {
        g = { left: m, right: p, mid: _, fullscreen: f };
        for (var e of h) e();
      }
    }
    function v(e) {
      return e === "left"
        ? m
        : e === "right"
          ? p
          : e === "mid"
            ? _
            : e === "fullscreen"
              ? f
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function S() {
      return s(y, C);
    }
    function R(e, t) {
      e: {
        if (e === "left") {
          m = t;
          break e;
        }
        if (e === "right") {
          p = t;
          break e;
        }
        if (e === "mid") {
          _ = t;
          break e;
        }
        if (e === "fullscreen") {
          f = t;
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
      b();
    }
    ((l.registerDrawerExit = c),
      (l.releaseDrawerId = d),
      (l.subscribeGlobalDrawerManagers = y),
      (l.getGlobalDrawerManager = v),
      (l.useGlobalDrawerManagers = S),
      (l.setGlobalDrawerManager = R));
  },
  98,
);
