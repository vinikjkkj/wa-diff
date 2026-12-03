__d(
  "MAIBACampaignPlanReasonEligibility",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.hasMountedLive,
        n = e.isFromHistory,
        r = e.isHumanAgent;
      return r !== !0 && (n !== !0 || t === !0);
    }
    function l(t, n) {
      return n && e(t);
    }
    ((i.isMAIBACampaignPlanReasonResponseEligible = e),
      (i.shouldShowMAIBACampaignPlanGlimmer = l));
  },
  66,
);
