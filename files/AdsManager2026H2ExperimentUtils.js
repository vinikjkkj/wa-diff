__d(
  "AdsManager2026H2ExperimentUtils",
  ["FBLogger", "getErrorSafe", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set();
    function s(t, n, o) {
      try {
        if (e.has(n)) return;
        (e.add(n),
          r("FBLogger")(o)
            .catching(r("getErrorSafe")(t))
            .warn("%s read failed", n));
      } catch (e) {}
    }
    function u() {
      return r("qex")._("3015") === !0;
    }
    function c() {
      return r("qex")._("3021") === !0;
    }
    function d() {
      return r("qex")._("2073") === !0;
    }
    function m() {
      return r("qex")._("47") === !0;
    }
    function p() {
      return r("qex")._("1213") === !0;
    }
    function _() {
      return r("qex")._("2710") === !0;
    }
    function f() {
      var e = r("qex")._("4489") == !0,
        t = r("gkx")("2593");
      return e || t;
    }
    function g() {
      try {
        return r("qex")._("2841") === !0;
      } catch (e) {
        return (s(e, "getShouldPrefetchDateRange", "am_date_prefetch"), !1);
      }
    }
    function h() {
      try {
        return r("gkx")("27978");
      } catch (e) {
        return (
          s(
            e,
            "getIsAccountInDateRangePrefetchExperimentWithoutExposure",
            "am_date_prefetch",
          ),
          !1
        );
      }
    }
    function y() {
      try {
        return r("qex")._("409") === !0;
      } catch (e) {
        return (
          s(e, "getShouldPrefetchOpenAdObject", "am_open_ad_object_prefetch"),
          !1
        );
      }
    }
    function C() {
      try {
        return r("qex")._("5846") === !0;
      } catch (e) {
        return (
          s(
            e,
            "getShouldPrefetchOpenAdObjectWithoutExposure",
            "am_open_ad_object_prefetch",
          ),
          !1
        );
      }
    }
    function b() {
      try {
        return r("gkx")("29321");
      } catch (e) {
        return (
          s(
            e,
            "getIsAccountInOpenAdObjectPrefetchExperimentWithoutExposure",
            "am_open_ad_object_prefetch",
          ),
          !1
        );
      }
    }
    function v() {
      try {
        return r("qex")._("6007") === !0;
      } catch (e) {
        return (
          s(e, "getShouldUsePrefetchingConsolidation", "am_filter_prefetch"),
          !1
        );
      }
    }
    function S() {
      try {
        return r("qex")._("6008") === !0;
      } catch (e) {
        return (
          s(
            e,
            "getShouldUsePrefetchingConsolidationWithoutExposure",
            "am_filter_prefetch",
          ),
          !1
        );
      }
    }
    function R(e) {
      return e === 1 ? "rolling" : e === 2 ? "calendar" : "control";
    }
    function L() {
      return R(r("qex")._("6035"));
    }
    function E() {
      return R(r("qex")._("6036"));
    }
    function k() {
      return r("qex")._("161");
    }
    function I(e) {
      var t = k();
      return t === e || t === 4;
    }
    function T() {
      return I(1);
    }
    function D() {
      return I(3);
    }
    ((l.warnPrefetchReadFailureOnce = s),
      (l.getShouldPreloadNewFeaturesSyd = u),
      (l.getShouldDeferAdsSliderEstimates = c),
      (l.getShouldDeferAymtDuplicationUpsellTip = d),
      (l.getShouldPrefetchLastFilterRemoval = m),
      (l.getShouldSkipExtensionRequestOnOverview = p),
      (l.getShouldDeferNeedsAttentionPillBootload = _),
      (l.getShouldUseStablePFRStorageIdentity = f),
      (l.getShouldPrefetchDateRange = g),
      (l.getIsAccountInDateRangePrefetchExperimentWithoutExposure = h),
      (l.getShouldPrefetchOpenAdObject = y),
      (l.getShouldPrefetchOpenAdObjectWithoutExposure = C),
      (l.getIsAccountInOpenAdObjectPrefetchExperimentWithoutExposure = b),
      (l.getShouldUsePrefetchingConsolidation = v),
      (l.getShouldUsePrefetchingConsolidationWithoutExposure = S),
      (l.getDatePresetExpansionGroup = L),
      (l.getDatePresetExpansionGroupWithoutExposure = E),
      (l.getShouldUseLargeL1Tier12Chunks = T),
      (l.getShouldLoadIntelligentComponentsWithoutIdle = D));
  },
  98,
);
