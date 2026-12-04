__d(
  "WAWebConsoleLogLevelChannel",
  [],
  function (t, n, r, o, a, i) {
    var e = "wa_web_console_log_level",
      l = null,
      s = null;
    function u(e) {
      var t = d();
      t != null && ((s = e), _(t, { type: "level", level: e }));
    }
    function c(e) {
      var t = p();
      t != null &&
        (t.addEventListener("message", function (t) {
          var n = f(t.data);
          n != null && e(n);
        }),
        _(t, { type: "request" }));
    }
    function d() {
      if (l == null) {
        var e;
        ((l = p()), (e = l) == null || e.addEventListener("message", m));
      }
      return l;
    }
    function m(e) {
      var t = l,
        n = s;
      t != null && n != null && g(e.data) && _(t, { type: "level", level: n });
    }
    function p() {
      return null;
    }
    function _(e, t) {
      e.postMessage(t);
    }
    function f(e) {
      return typeof e == "object" &&
        e != null &&
        e.type === "level" &&
        typeof e.level == "number"
        ? e.level
        : null;
    }
    function g(e) {
      return typeof e == "object" && e != null && e.type === "request";
    }
    ((i.publishConsoleLogLevel = u), (i.subscribeConsoleLogLevel = c));
  },
  66,
);
