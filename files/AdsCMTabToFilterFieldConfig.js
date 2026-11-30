__d(
  "AdsCMTabToFilterFieldConfig",
  [
    "invariant",
    "AdsCMFilterFieldConfig",
    "AdsCMTabUtils",
    "AdsGenericFilterFieldConfigUtil",
    "AdsInsightsUserFilter",
    "AdsObjectTypes",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = {};
    ((d.ad_groups = [
      (c = r("AdsCMFilterFieldConfig")).CAMPAIGN_GROUP_NAME,
      c.CAMPAIGN_NAME,
      c.ADGROUP_NAME,
      c.CAMPAIGN_GROUP_ID_SEARCH,
      c.CAMPAIGN_ID_SEARCH,
      c.ADGROUP_ID_SEARCH,
      c.ADGROUP_STATUS,
      c.OBJECTIVE,
      c.BILLING_EVENT,
      c.OPTIMIZATION_GOAL,
      c.COST_PER,
      c.LIFETIME_SPENT,
      c.METRIC_CPA,
      c.METRIC_CPM,
      c.METRIC_FREQUENCY,
      c.METRIC_IMPRESSIONS,
      c.METRIC_REACH,
      c.METRIC_RESULTS,
      c.PLACEMENT,
      c.DATE_UPDATED,
      c.DELIVERY_AGE,
      c.DELIVERY_GENDER,
    ].filter(function (e) {
      return e;
    })),
      (d.campaigns = [
        c.CAMPAIGN_GROUP_NAME,
        c.CAMPAIGN_NAME,
        c.ADGROUP_NAME,
        c.CAMPAIGN_GROUP_ID_SEARCH,
        c.CAMPAIGN_ID_SEARCH,
        c.ADGROUP_ID_SEARCH,
        c.CAMPAIGN_STATUS,
        c.OBJECTIVE,
        c.BILLING_EVENT,
        c.OPTIMIZATION_GOAL,
        c.COST_PER,
        c.LIFETIME_SPENT,
        c.METRIC_CPA,
        c.METRIC_CPM,
        c.METRIC_FREQUENCY,
        c.METRIC_IMPRESSIONS,
        c.METRIC_REACH,
        c.METRIC_RESULTS,
        c.PLACEMENT,
        c.DATE_UPDATED,
        c.DELIVERY_AGE,
        c.DELIVERY_GENDER,
      ].filter(function (e) {
        return e;
      })),
      (d.campaign_groups = [
        c.CAMPAIGN_GROUP_NAME,
        c.CAMPAIGN_NAME,
        c.ADGROUP_NAME,
        c.CAMPAIGN_GROUP_ID_SEARCH,
        c.CAMPAIGN_ID_SEARCH,
        c.ADGROUP_ID_SEARCH,
        c.CAMPAIGN_GROUP_STATUS,
        c.OBJECTIVE,
        c.COST_PER,
        c.LIFETIME_SPENT,
        c.METRIC_CPA,
        c.METRIC_CPM,
        c.METRIC_FREQUENCY,
        c.METRIC_IMPRESSIONS,
        c.METRIC_REACH,
        c.METRIC_RESULTS,
        c.BUYING_TYPE,
        c.PLACEMENT,
        c.DATE_UPDATED,
        c.DELIVERY_AGE,
        c.DELIVERY_GENDER,
      ].filter(function (e) {
        return e;
      })),
      (d.transactions = [
        c.CAMPAIGN_GROUP_NAME,
        c.CAMPAIGN_NAME,
        c.ADGROUP_NAME,
        c.CAMPAIGN_GROUP_ID_SEARCH,
        c.CAMPAIGN_ID_SEARCH,
        c.ADGROUP_ID_SEARCH,
        c.PAYMENT_METHOD,
        c.AMOUNT_BILLED,
        c.PAYMENT_STATUS,
        c.BILLING_REASON,
        c.REFERENCE_NUMBER,
        c.TRANSACTION_ID,
      ].filter(function (e) {
        return e;
      })),
      (d.accounts = []));
    var m = [
      (e = o("AdsInsightsUserFilter")).navigationIDField(
        (u = r("AdsObjectTypes")).ACCOUNT,
      ),
      e.navigationIDField(u.CAMPAIGN_GROUP),
      e.navigationIDField(u.CAMPAIGN),
      e.navigationIDField(u.ADGROUP),
      "campaign_id",
      "adset_id",
      "adgroup_id",
      "id",
    ];
    function p(e) {
      return (e in d || s(0, 2392, e), d[e]);
    }
    function _(e, t) {
      if (
        m.some(function (t) {
          return e.name === t;
        })
      )
        return !0;
      var n = r("AdsGenericFilterFieldConfigUtil").getConfigByFieldOrNull(
        r("AdsCMFilterFieldConfig"),
        e,
      );
      return n ? d[t].includes(n) : !1;
    }
    function f(e, t) {
      if (
        m.some(function (t) {
          return t === e;
        })
      )
        return !0;
      var n = o("AdsCMTabUtils").getManagementTabForObjectType(t);
      return d[n].some(function (t) {
        return t.field.name === e;
      });
    }
    ((l.getFieldsForTab = p),
      (l.isFieldValidForTab = _),
      (l.isFieldValidForLevel = f));
  },
  98,
);
