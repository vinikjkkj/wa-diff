__d(
  "CTXWebsiteURLExtractionUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      for (var n of e) {
        var r = t(n.trim());
        if (r != null) return r;
      }
      return null;
    }
    function l(e, t) {
      var n,
        r =
          (n = e == null ? void 0 : e.match(/https:\/\/[^\s<>\"\'`]+/g)) != null
            ? n
            : [];
      for (var o of r) {
        for (
          var a = o.replace(/[.,!?;:\"\'\]]+$/, "");
          a.endsWith(")") && a.split(")").length > a.split("(").length;
        )
          a = a.slice(0, -1);
        if (t(a)) return a;
      }
      return null;
    }
    ((i.getFirstWebsiteURL = e), (i.getFirstWebsiteURLFromAdText = l));
  },
  66,
);
