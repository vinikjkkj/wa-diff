__d(
  "AdsCampaignGroupBudgetValidationUtils",
  [
    "errorCode",
    "errorDesc",
    "fbt",
    "AdsAPICampaignRecordUtils",
    "AdsBudgetValidationUtils",
    "AdsCampaignBudgetConstants.experimental",
    "AdsError",
    "AdsErrorsCTAStrings",
    "AdsODAXUtils",
    "adsCampaignIsCampaignActive",
    "adsGetCampaignGroupBudget",
    "errorSummary",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e,
      d,
      m = ["campaign_spend_limit"],
      p = ["campaign_spend_cap"],
      _ = ["campaign_min_spend_target"],
      f = ["campaign_min_spend_target_or_campaign_group_budget_path"],
      g = ["asa_campaign_existing_customer_budget_percentage_target"],
      h = {
        bid: new (e = r("AdsError"))(
          2016046,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {
            level: e.Level.WARN,
            title: (d = r("errorSummary"))._(function (e) {
              return e._(/*BTDS*/ "");
            }),
          },
        ),
        campaignGroupBudget: new e(
          1885650,
          u._(function (e, t) {
            return e._(/*BTDS*/ "", [
              e._param("minimum_budget", t.minimum_budget),
            ]);
          }, {}),
          {
            level: e.Level.WARN,
            title: d._(function (e) {
              return e._(/*BTDS*/ "");
            }),
          },
        ),
        optimizationGoal: new e(
          2016047,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {
            level: e.Level.NOTIFY,
            title: d._(function (e) {
              return e._(/*BTDS*/ "");
            }),
          },
        ),
        minSpend: new e(
          2016055,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {
            level: e.Level.RECOMMEND,
            title: d._(function (e) {
              return e._(/*BTDS*/ "");
            }),
          },
        ),
        spendCapConflict: new e(
          1885665,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {
            level: e.Level.WARN,
            title: d._(function (e) {
              return e._(/*BTDS*/ "");
            }),
            cta: r("AdsErrorsCTAStrings").EDIT_SPEND_LIMIT,
            path: m,
          },
        ),
        maxMinSpendLimitCoexisting: new e(
          2446299,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {
            level: e.Level.RECOMMEND,
            title: d._(function (e) {
              return e._(/*BTDS*/ "");
            }),
            helpCenterID: "2325095000852187",
            cta: c._(/*BTDS*/ ""),
            path: m,
          },
        ),
        maxSpendLimitAndBudgetConflict: new e(
          2446317,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {
            level: e.Level.RECOMMEND,
            title: d._(function (e) {
              return e._(/*BTDS*/ "");
            }),
            helpCenterID: "2325095000852187",
            cta: c._(/*BTDS*/ ""),
            path: m,
          },
        ),
        minSpendLimitAndCampaignBudgetConflict: new e(
          1885648,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {
            level: e.Level.WARN,
            title: d._(function (e) {
              return e._(/*BTDS*/ "");
            }),
            path: f,
          },
        ),
        campaignGroupSpendCapLowerThanBudgetError: new e(
          3858640,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          {},
        ),
      },
      y = [h.campaignGroupBudget],
      C = [h.bid, h.optimizationGoal],
      b = [h.spendCapConflict, h.maxMinSpendLimitCoexisting],
      v = [h.maxSpendLimitAndBudgetConflict];
    function S(e, t) {
      if (!e.length) return !0;
      for (var n = r("getByPath")(e[0], t), o = 1, a = e.length; o < a; o++)
        if (n !== r("getByPath")(e[o], t)) return !1;
      return !0;
    }
    function R(e) {
      return (
        (k(e.daily_min_spend_target) && I(e.daily_spend_cap)) ||
        (k(e.lifetime_min_spend_target) && I(e.lifetime_spend_cap))
      );
    }
    function L(e) {
      return I(e.daily_spend_cap) || I(e.lifetime_spend_cap);
    }
    function E(e) {
      return e != null && Number(e) !== 0;
    }
    function k(e) {
      return e != null && Number(e) !== 0;
    }
    function I(e) {
      return e != null && Number(e) !== 922337203685478;
    }
    function T(e) {
      return e
        .map(function (e) {
          var t, n;
          return Number(
            (t = (n = e.daily_spend_cap) != null ? n : e.lifetime_spend_cap) !=
              null
              ? t
              : 922337203685478,
          );
        })
        .reduce(function (e, t) {
          return e + t;
        });
    }
    function D(e) {
      var t = e.map(function (e) {
        var t, n;
        return Number(
          (t =
            (n = e.daily_min_spend_target) != null
              ? n
              : e.lifetime_min_spend_target) != null
            ? t
            : 0,
        );
      });
      return t.reduce(function (e, t) {
        return e + t;
      });
    }
    function x(e, t) {
      var n = e.filter(function (e) {
        return t.some(function (t) {
          return +t.key == +e.key;
        });
      });
      return n.length === e.length ? e : n;
    }
    function $(e) {
      return x(e, y);
    }
    function P(e) {
      return x(e, C);
    }
    function N(e) {
      return x(e, b);
    }
    function M(e) {
      return x(e, v);
    }
    function w(e, t, n, r) {
      return A(e, t, n, r).minBudget;
    }
    function A(e, t, n, a) {
      var i = 0,
        l = 0,
        s = !1,
        u = !1;
      for (var c of a) {
        var d,
          m = o("AdsBudgetValidationUtils").getMinimumBudgetByBudgetType(
            n.buying_type,
            o("AdsODAXUtils").maybeTranslateObjective(
              n.objective,
              o("AdsAPICampaignRecordUtils").getPromotedObjectType(
                n.objective,
                c,
              ),
              c.optimization_goal,
            ),
            n.objective,
            e,
            c,
            t,
            !0,
            !1,
            null,
            c,
          );
        ((i += m.minBudget),
          (l += (d = m.minBudgetExperimental) != null ? d : m.minBudget),
          m.minBudgetExperimental != null && (s = !0),
          (u = u || m.shouldMaybeExposeQE));
      }
      var p = a.reduce(function (e, n) {
        return (
          e +
          (r("adsCampaignIsCampaignActive")(n)
            ? o("AdsBudgetValidationUtils").getCampaignOccupiedSpend(n, t)
            : 0)
        );
      }, 0);
      return (
        t === "lifetime" &&
          (p = Math.max(
            p,
            (+n.lifetime_spent || 0) +
              r("AdsCampaignBudgetConstants.experimental")
                .TODAY_YESTERDAY_SPEND_COEF *
                ((+n.today_spent || 0) + (+n.yesterday_spent || 0)),
          )),
        {
          minBudget: Math.max(i, p),
          minBudgetExperimental: s ? l : null,
          shouldMaybeExposeQE: u,
        }
      );
    }
    ((l.CAMPAIGN_SPEND_LIMIT_PATH = m),
      (l.CAMPAIGN_SPEND_CAP_PATH = p),
      (l.CAMPAIGN_MIN_SPEND_TARGET_PATH = _),
      (l.CAMPAIGN_MIN_SPEND_TARGET_OR_CAMPAIGN_GROUP_BUDGET_PATH = f),
      (l.ASA_CAMPAIGN_EXISTING_CUSTOMER_BUDGET_PERCENTAGE_PATH = g),
      (l.errors = h),
      (l.haveUniformField = S),
      (l.isMaxMinSpendLimitsCoexisting = R),
      (l.hasMaxSpendLimit = L),
      (l.isValidBudgetSpendPercentage = E),
      (l.isValidMinSpendLimit = k),
      (l.isValidMaxSpendLimit = I),
      (l.getCampaignMaxSpendSum = T),
      (l.getCampaignMinSpendSum = D),
      (l.filterErrors = x),
      (l.filterCampaignGroupBudgetErrors = $),
      (l.filterBudgetErrors = P),
      (l.filterMaxMinSpendCapSetupErrors = N),
      (l.filterMaxSpendCapErrors = M),
      (l.getMinRequiredBudget = w),
      (l.getMinRequiredBudgetData = A),
      (l.getCampaignGroupBudget = r("adsGetCampaignGroupBudget")));
  },
  226,
);
