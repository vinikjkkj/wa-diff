__d(
  "MAIBAAudienceSendComposerSnapshotRegistry",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = null;
    function l(e) {
      var t = e.audienceSelection.includedAudienceIDs;
      return {
        budget_mode: e.scheduleAndBudget.budgetMode,
        campaign_budget: e.scheduleAndBudget.campaignBudget,
        composer: "business_messaging_hub_audience_send",
        customer_list_id: t.length === 1 ? t[0] : null,
        customer_list_ids: t,
        maximum_price: e.scheduleAndBudget.maximumBid,
      };
    }
    function s(t) {
      e = t;
    }
    function u() {
      return e;
    }
    function c() {
      e = null;
    }
    ((i.buildAudienceSendComposerSnapshot = l),
      (i.publishSnapshot = s),
      (i.getSnapshot = u),
      (i.clearSnapshot = c));
  },
  66,
);
