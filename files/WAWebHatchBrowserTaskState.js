__d(
  "WAWebHatchBrowserTaskState",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e === "COMPLETED" || e === "FAILED" || e === "STOPPED";
    }
    function l(e) {
      return e != null && e.trim() !== "" ? e : null;
    }
    function s(e) {
      return e.slice(e.lastIndexOf(":") + 1).trim();
    }
    var u = /^:card:([1-9]\d*)$/;
    function c(e, t) {
      var n,
        r = "browser-task:" + t;
      if (e == null || !e.startsWith(r)) return null;
      var o = e.slice(r.length);
      if (o === "") return 0;
      var a = (n = u.exec(o)) == null ? void 0 : n[1];
      return a != null ? Number(a) : null;
    }
    ((i.isSettledBrowserTaskState = e),
      (i.nonBlank = l),
      (i.normalizedBrowserTaskID = s),
      (i.browserTaskCardGeneration = c));
  },
  66,
);
