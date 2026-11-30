__d(
  "AdsCampaignGoalNCAAutoOptInLogging",
  [
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsInterfacesLogger",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("justknobx")._("7142");
    }
    var s = !1;
    function u(e) {
      s = e;
    }
    function c(e, t, n, a, i) {
      var l, u;
      !s ||
        !o("AdsAPICampaignRecordUtils").isNewCampaign(a) ||
        n !== r("AdsAPIObjectives").OUTCOME_SALES ||
        ((l = a.campaign_goal) == null ? void 0 : l.type) !== 2 ||
        r("AdsInterfacesLogger").logOnce({
          eventName: "goal_expression_nca_auto_opt_in_during_draft_creation",
          data:
            ((u = {}),
            (u.campaign_id = e),
            (u.campaign_group_id = t),
            (u.objective = n),
            (u.source = i),
            (u.vital = !0),
            u),
        });
    }
    ((l.isNCAAutoOptInSalesOnlyEnabled = e),
      (l.markCreateFlowNCAAutoOptIn = u),
      (l.attributeCreateFlowNCAAutoOptIn = c));
  },
  98,
);
