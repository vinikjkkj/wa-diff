__d(
  "WAWebGroupMuseMemberFeatureRecord",
  ["WAWebGroupMuseMemberGating", "WAWebHatchBrowserTaskState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map(),
      s = new Map(),
      u = new Set();
    function c(t) {
      var n = t.feature,
        r = t.groupWid,
        a = t.taskID;
      if (n === "spaces" || a == null) p(e, r, n);
      else {
        var i = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(a);
        if (i === "") return;
        p(s, r, i);
      }
      u.forEach(function (e) {
        return e();
      });
    }
    function d(t, n) {
      if (o("WAWebGroupMuseMemberGating").areGroupMuseMemberEntryPointsHidden())
        return !0;
      var r = e.get(t);
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "space"
        )
          return (r == null ? void 0 : r.has("spaces")) === !0;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "browser_task" &&
          "taskID" in e
        ) {
          var n,
            a = e.taskID;
          return (
            (r == null ? void 0 : r.has("browser")) === !0 ||
            ((n = s.get(t)) == null
              ? void 0
              : n.has(
                  o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(a),
                )) === !0
          );
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(n);
    }
    function m(e) {
      u.add(e);
      var t = o(
        "WAWebGroupMuseMemberGating",
      ).subscribeToGroupMuseMemberEntryPointsHidden(e);
      return function () {
        (u.delete(e), t());
      };
    }
    function p(e, t, n) {
      var r,
        o = (r = e.get(t)) != null ? r : new Set();
      (o.add(n), e.set(t, o));
    }
    ((l.noteGroupMuseMemberFeatureOff = c),
      (l.isGroupMuseMemberCardClosed = d),
      (l.subscribeToGroupMuseMemberFeatureRecord = m));
  },
  98,
);
