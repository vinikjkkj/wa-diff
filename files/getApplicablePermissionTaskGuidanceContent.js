__d(
  "getApplicablePermissionTaskGuidanceContent",
  ["PermissionTaskGuidanceType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (e == null || e.length === 0) return null;
      var n = new Map(
        e.map(function (e) {
          return [e.type, e];
        }),
      );
      for (var o of r("PermissionTaskGuidanceType").members()) {
        var a,
          i = (a = n.get(o)) == null ? void 0 : a.guidance(t);
        if (i != null && i.isVisible) return i.content;
      }
      return null;
    }
    l.default = e;
  },
  98,
);
