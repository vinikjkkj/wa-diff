__d(
  "AdsMgmtWTMColumnOrderingGating",
  ["$InternalEnum", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({ CONTROL: "control", MCS_FIRST: "mcs_first" });
    function s(e) {
      return e ? r("gkx")("16358") : r("gkx")("7264");
    }
    function u(t) {
      if (!s(t)) return e.CONTROL;
      var n = t ? r("qex")._("444") : r("qex")._("446");
      return n === "MCS_FIRST" ? e.MCS_FIRST : e.CONTROL;
    }
    function c(t) {
      return u(t) !== e.CONTROL;
    }
    ((l.WTMAMPurchaseMetricsArm = e),
      (l.getIsAccountInWTMHighIntentCohort = s),
      (l.getWTMAMPurchaseMetricsArm = u),
      (l.getIsAccountInWTMMessagingColumnOrdering = c));
  },
  98,
);
