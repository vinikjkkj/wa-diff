__d(
  "WASenderKeyRotationGating",
  ["gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("justknobx")._("3094");
    }
    function s() {
      return e() && r("gkx")("30687");
    }
    function u() {
      return e() && r("gkx")("30688");
    }
    ((l.isSenderKeyDistributionRecordEnabled = e),
      (l.isStaleHolderRotationEnabled = s),
      (l.isIdentityChangeRotationEnabled = u));
  },
  98,
);
