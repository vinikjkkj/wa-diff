__d(
  "AdsPEDeliveryPushInsightUtil",
  [
    "fbt",
    "$InternalEnum",
    "AdsBudgetOverspendWarningUtilsShared",
    "AdsCurrencyFormatter",
    "AdsExperimentsMulticellCreativeTestConstants",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [
        "active",
        "ad_set_in_learning_phase",
        "delivery_limited",
        "learning_exit_unsuccessful",
      ],
      u = s._(/*BTDS*/ "");
    function c(t) {
      return t.some(function (t) {
        return e.includes(t);
      });
    }
    function d(e, t) {
      return {
        caller: "ADS_MANAGER_TABLE",
        filter: {
          account_id: e,
          ad_objects_spec: { object_ids: t, level: "L1" },
          expires_after: 0,
          purpose: "DELIVERY_PUSH",
          symptom: "DELTA",
          lever: "BUDGET",
        },
      };
    }
    var m = n("$InternalEnum")({
      UseExisting: "use_existing",
      AddNew: "add_new",
    });
    function p() {
      return r("gkx")("18973");
    }
    function _(e) {
      return e == null || e <= 0;
    }
    function f(e) {
      var t = e.additiveBudget,
        n = e.budgetPercentage,
        r = e.isAdditive,
        a = e.isDailyBudget,
        i = e.previousValidDailyBudget;
      return r
        ? _(t)
        : n == null ||
            n <= 0 ||
            n >
              o("AdsExperimentsMulticellCreativeTestConstants")
                .MAX_TEST_BUDGET_PERCENTAGE
          ? !0
          : a
            ? i == null || i <= 0
            : !1;
    }
    function g(e) {
      var t = e.accountAvgDailyCampaignBudget,
        n = e.accountAvgDailyCampaignGroupBudget,
        a = e.additiveBudget,
        i = e.currency,
        l = e.existingParentDailyBudget,
        u = e.isCBO;
      if (a == null || a <= 0 || l == null || r("gkx")("15120")) return null;
      var c = l + a,
        d = o("AdsBudgetOverspendWarningUtilsShared").shouldShowWarning(
          c,
          null,
          l,
          u ? n : t,
          null,
        );
      if (!d) return null;
      var m = o("AdsCurrencyFormatter").formatCurrencyWithNumberDelimiters(
        i,
        c,
      );
      return u
        ? s._(/*BTDS*/ "", [s._param("new daily campaign budget", m)])
        : s._(/*BTDS*/ "", [s._param("new daily ad set budget", m)]);
    }
    ((l.DELIVERY_PUSH_PILL_TEXT = u),
      (l.isDeliverySubstatusSupported = c),
      (l.getBatchedBrainInsightsInput = d),
      (l.DeliveryPushBudgetSource = m),
      (l.getIsAdditiveBudgetEnabled = p),
      (l.getIsAdditiveBudgetInvalid = _),
      (l.getIsBudgetInvalid = f),
      (l.getAdditiveBudgetOverspendWarning = g));
  },
  226,
);
