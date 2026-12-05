__d(
  "WAWebHatchImpressionClaims",
  ["WAWebHatchApprovalManager"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1024,
      s = new Set(),
      u = !1;
    function c(t) {
      if ((p(), s.has(t))) return !1;
      if (s.size >= e) {
        var n = s.values().next();
        n.done === !1 && s.delete(n.value);
      }
      return (s.add(t), !0);
    }
    function d() {
      s.clear();
    }
    function m(e) {
      return (
        !r("WAWebHatchApprovalManager").isDeciding(e) &&
        !r("WAWebHatchApprovalManager").isRefreshing(e) &&
        (r("WAWebHatchApprovalManager").getApproval(e) == null ||
          r("WAWebHatchApprovalManager").isSettled(e))
      );
    }
    function p() {
      u ||
        ((u = !0),
        r("WAWebHatchApprovalManager").subscribe(function () {
          for (var e of s) m(e) && s.delete(e);
        }));
    }
    ((l.claimHatchImpression = c), (l.resetHatchImpressionClaims = d));
  },
  98,
);
