__d(
  "AdsCTVIncompatibleSelections",
  [
    "AdsAPIBidStrategies",
    "AdsAPIDevicePlatform",
    "AdsAPIPacingType",
    "AdsBulkValueUtils",
    "AdsCTVDisabledStrings",
    "AdsCTVSwitchRestrictionUtils",
    "AdsMixedValue",
    "AdsTargetingCountryUtils",
    "AttributionSettingType",
    "DeepRecord",
    "adsRegulatedCategoryGetCountriesFromCountryGroup",
    "adsRegulatedCategoryIsPoliticalCategorySelected",
    "getCTVAttributionModel",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      buying_type: 0,
      bid_strategy: 2,
      ab_test: 3,
      audience_segment_reporting: 4,
      siep_special_ad_category: 5,
      conversion_location: 6,
      performance_goal: 7,
      attribution_model: 8,
      value_rules: 9,
      attribution_window: 10,
      attribution_count_type: 11,
      delivery_type: 12,
      performance_goal_awareness: 13,
      cost_per_result: 14,
      audience_location: 15,
      target_frequency: 16,
      dynamic_creative: 17,
    };
    function s(e) {
      var t,
        n,
        a = e.attributionCountType,
        i = e.attributionWindowSettings,
        l = e.audienceSegmentReportingCustomAudienceGroups,
        s = e.bidStrategy,
        u = e.hasAudienceSegmentReportingSignal,
        c = e.hasValueRules,
        d = e.isIncrementalAttributionEnabled,
        m = e.isPassbackAttribution,
        p = e.pacingType;
      return {
        attributionCountType: (n = o("AdsBulkValueUtils")).getUniformValue(a),
        attributionEngagedViewWindowDays: n.getUniformValue(
          i.engagedVideoViewAttributionWindowDays,
        ),
        attributionModel: r("getCTVAttributionModel")(
          n.getUniformValue(d),
          n.getUniformValue(m),
          d instanceof r("AdsMixedValue") || m instanceof r("AdsMixedValue"),
        ),
        attributionViewWindowDays: o("AdsBulkValueUtils").getUniformValue(
          i.viewAttributionWindowDays,
        ),
        audienceSegmentReportingCustomAudienceGroups: l,
        bidStrategy: o("AdsBulkValueUtils").getUniformValue(s),
        hasAudienceSegmentReportingSignal: u,
        hasValueRules:
          (t = o("AdsBulkValueUtils").getUniformValue(c)) != null ? t : !1,
        pacingType: o("AdsBulkValueUtils").getUniformValue(p),
      };
    }
    var u = new Map([
      ["X1D_CLICK", { days: 1, event: "click" }],
      ["X7D_CLICK", { days: 7, event: "click" }],
      ["X1D_VIEW", { days: 1, event: "view" }],
      ["X1D_EVC", { days: 1, event: "engaged_view" }],
    ]);
    function c(e, t) {
      var n = [];
      for (var r of e != null ? e : []) {
        var o = u.get(r);
        o != null && o.event === t && n.push(o.days);
      }
      return n;
    }
    function d(e, t, n) {
      var r = c(e, t);
      return r.length === 0 ? !1 : n == null || !r.includes(n);
    }
    function m(e, t, n) {
      return d(e, "view", t) || d(e, "engaged_view", n);
    }
    function p(e) {
      return (
        e === "ENGAGED_USER_SEGMENTATION" || e === "EXISTING_USER_SEGMENTATION"
      );
    }
    function _(e, t) {
      var n;
      return (
        e ||
        ((n =
          t == null
            ? void 0
            : t.some(function (e) {
                return (
                  e != null &&
                  p(e.group_type) &&
                  e.custom_audience_ids.length > 0
                );
              })) != null
          ? n
          : !1)
      );
    }
    function f(e) {
      var t,
        n = r("AdsAPIPacingType");
      return (t =
        e == null
          ? void 0
          : e
              .map(function (e) {
                return n[e];
              })
              .filter(Boolean)) != null
        ? t
        : null;
    }
    function g(e) {
      var t,
        n = r("AttributionSettingType");
      return (t =
        e == null
          ? void 0
          : e
              .map(function (e) {
                return n[e];
              })
              .filter(function (e) {
                return e != null;
              })) != null
        ? t
        : null;
    }
    function h(e, t) {
      var n,
        a = e.targetingGeoLocations;
      if (a == null) return !1;
      var i = r("DeepRecord").isDeepRecord(a) ? a.toJS() : a,
        l = ((n = i.country_groups) != null ? n : []).some(function (e) {
          var n = o(
            "adsRegulatedCategoryGetCountriesFromCountryGroup",
          ).adsRegulatedCategoryGetCountriesFromCountryGroup(e);
          return (
            n.length === 0 ||
            n.some(function (e) {
              return !t.includes(e);
            })
          );
        });
      return l
        ? !0
        : o("AdsTargetingCountryUtils")
            .getUniqueCountriesSorted(i, !1)
            .some(function (e) {
              return !t.includes(e);
            });
    }
    function y(t, n) {
      var a = n.attributionCountType,
        i = n.attributionEngagedViewWindowDays,
        l = n.attributionModel,
        s = n.attributionViewWindowDays,
        u = n.audienceSegmentReportingCustomAudienceGroups,
        c = n.bidStrategy,
        d = n.hasAudienceSegmentReportingSignal,
        p = n.hasValueRules,
        y = n.pacingType,
        C = o("AdsCTVSwitchRestrictionUtils").getCTVSettingIncompatibilities(t),
        b = o("AdsCTVSwitchRestrictionUtils").getCTVSwitchFeatureRestrictions(
          t,
        );
      (b == null ? void 0 : b.is_siep_special_ad_category_eligible) === !1 &&
        r("adsRegulatedCategoryIsPoliticalCategorySelected")(
          t.specialAdCategories,
        ) &&
        C.push("siep_special_ad_category");
      var v = b == null ? void 0 : b.eligible_countries;
      (v != null && v.length > 0 && h(t, v) && C.push("audience_location"),
        (b == null ? void 0 : b.is_audience_segment_reporting_eligible) ===
          !1 &&
          _(d, u) &&
          C.push("audience_segment_reporting"),
        (b == null ? void 0 : b.is_cost_per_result_eligible) === !1 &&
          c === r("AdsAPIBidStrategies").COST_CAP &&
          C.push("cost_per_result"),
        (b == null ? void 0 : b.is_value_rules_eligible) === !1 &&
          p &&
          C.push("value_rules"));
      var S = b == null ? void 0 : b.eligible_bid_strategies;
      c != null &&
        S != null &&
        S.length > 0 &&
        !S.includes(c) &&
        C.push("bid_strategy");
      var R = g(b == null ? void 0 : b.eligible_attribution_models);
      (l != null &&
        R != null &&
        R.length > 0 &&
        !R.includes(l) &&
        C.push("attribution_model"),
        m(b == null ? void 0 : b.eligible_attribution_windows, s, i) &&
          C.push("attribution_window"));
      var L = b == null ? void 0 : b.eligible_attribution_count_types;
      a != null &&
        L != null &&
        L.length > 0 &&
        !L.some(function (e) {
          return e === a;
        }) &&
        C.push("attribution_count_type");
      var E = f(
          o("AdsCTVSwitchRestrictionUtils").getEligibleCTVDeliveryTypes(t),
        ),
        k =
          y == null
            ? void 0
            : y.find(function (e) {
                return E != null && !E.includes(e);
              });
      return (
        k != null && E != null && E.length > 0 && C.push("delivery_type"),
        C.sort(function (t, n) {
          return e[t] - e[n];
        })
      );
    }
    function C(e, t) {
      var n = y(e, t),
        a = n[0];
      return a == null
        ? null
        : new Map([
            [
              r("AdsAPIDevicePlatform").CONNECTED_TV,
              o("AdsCTVDisabledStrings").getCTVUnavailableReasonTooltip(a),
            ],
          ]);
    }
    ((l.buildCTVSwitchDeliveryState = s),
      (l.getCTVIncompatibilities = y),
      (l.getCTVDevicePlatformIneligibility = C));
  },
  98,
);
