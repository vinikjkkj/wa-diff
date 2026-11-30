__d(
  "AdsCFLoggingUtils",
  ["AdsCFLogger", "LogHistory"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("LogHistory").getInstance("AdsCFLoggerStore");
    function s(e, t) {
      var n = t || {};
      (r("AdsCFLogger").log(e, n), u(e, n));
    }
    function u(t, n) {
      var r = n || {};
      e.log(t, JSON.stringify(r));
    }
    function c(e) {
      var t = e.type === "warn" ? "warning" : "fatal_error";
      s(t, {
        message: e.message,
        stack_trace: e.stack,
        error_script: e.script,
        error_type: e.name,
        error_line: e.line,
      });
    }
    function d(e, t) {
      s("page_selection", { pageID: t, actionType: e });
    }
    ((l.log = s),
      (l.logToBugReport = u),
      (l.logJSError = c),
      (l.logPageSelection = d));
  },
  98,
);
