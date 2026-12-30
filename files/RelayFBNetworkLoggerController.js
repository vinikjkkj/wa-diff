__d(
  "RelayFBNetworkLoggerController",
  ["RelayAPIConfig"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e =
        r("RelayAPIConfig").enableNetworkLogger &&
        console.groupCollapsed != null,
      s = e && r("RelayAPIConfig").enableVerboseNetworkLogger,
      u = [],
      c = [];
    typeof document == "undefined"
      ? typeof window != "undefined" &&
        ((window.RelayFBNetworkLoggerController = this),
        e ||
          d(
            "RelayFBNetworkLoggerController.enableLogging(/*true for verbose*/)",
          ))
      : e ||
        d(
          "require('RelayFBNetworkLoggerController').enableLogging(/*true for verbose*/);",
        );
    function d(e) {
      var n;
      ((n = t) == null || (n = n.process) == null || (n = n.env) == null
        ? void 0
        : n.NODE_ENV) == null && "" + e;
    }
    function m() {
      return e;
    }
    function p(t) {
      (t === void 0 && (t = !1),
        console.groupCollapsed != null && ((e = !0), t && (s = !0)));
    }
    function _() {
      e = !1;
    }
    function f() {
      return c;
    }
    function g() {
      for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
        n[r] = arguments[r];
      if ((c.push([].concat(u, n)), c.length > 1e3 && c.shift(), e)) {
        var o;
        (o = console).log.apply(o, n);
      }
    }
    function h(t, n, r) {
      r === void 0 && (r = !1);
      var o = r && !s,
        a = e && !o;
      if (a) {
        (u.push(t), console.groupCollapsed(t));
        try {
          n();
        } finally {
          (u.pop(), console.groupEnd());
        }
      }
    }
    i.exports = {
      disableLogging: _,
      dumpLogs: f,
      enableLogging: p,
      isEnabled: m,
      log: g,
      logGroup: h,
    };
  },
  34,
);
