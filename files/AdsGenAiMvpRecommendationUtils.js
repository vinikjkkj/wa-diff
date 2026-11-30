__d(
  "AdsGenAiMvpRecommendationUtils",
  [
    "AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent",
    "AdsRecommendationsExperimentUtils",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "test_fe_eligibility",
      s = "test_pfr_inputs",
      u = new Set();
    function c() {
      return r("qex")._("4887") === e;
    }
    function d() {
      var t = r("qex")._("4887"),
        n = [e, s];
      return t == null || !n.includes(t);
    }
    function m(e, t, n) {
      return p(e, t, !1, n);
    }
    function p(e, t, n, a) {
      if (e == null) return !1;
      if (r("gkx")("11355")) return !0;
      var i = n === !1,
        l;
      return (
        i ? (l = r("qex")._("4888")) : (l = r("qex")._("4889")),
        i &&
          r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
            function () {
              return {
                ad_account_id: e,
                experiment: "gen_ai_mvp_pfr",
                exposure_surface: a != null ? String(a) : "null",
                event: "gen_qe_and_log_exposure",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(l),
                experiment_extra_data: { ad_object_ids: JSON.stringify(t) },
              };
            },
          ),
        l === !0
      );
    }
    function _(e, t, n) {
      return g(e, t, !1, n);
    }
    function f(e, t) {
      return g(e, t, !0, void 0);
    }
    function g(e, t, n, a) {
      if (e == null) return !1;
      if (r("gkx")("11355")) return !0;
      var i = n === !1,
        l;
      return (
        i ? (l = r("qex")._("540")) : (l = r("qex")._("655")),
        i &&
          r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
            function () {
              return {
                ad_account_id: e,
                experiment: "gen_ai_mvp_mfr",
                exposure_surface: a != null ? String(a) : "null",
                event: "gen_qe_and_log_exposure",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(l),
                experiment_extra_data: {
                  ad_object_ids: JSON.stringify(t),
                  experiment: "gen_ai_mvp_mfr",
                },
              };
            },
          ),
        l === !0
      );
    }
    function h(e, t) {
      if (e == null) return null;
      var n = r("qex")._("3197"),
        o = r("qex")._("3293");
      return n !== !0
        ? null
        : (u.has(String(e)) ||
            (u.add(String(e)),
            r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
              function () {
                return {
                  ad_account_id: e,
                  experiment: "gen_ai_mvp_preview_hub",
                  exposure_surface: "preview_hub",
                  event: "gen_qe_and_log_exposure",
                  qe_group: o != null ? o : "unknown",
                  experiment_extra_data: {
                    ad_object_ids: JSON.stringify(t),
                    variant: o,
                  },
                };
              },
            )),
          o === "cherry_pick" || o === "cherry_pick_top" || o === "bulk_adopt"
            ? o
            : null);
    }
    function y(e, t) {
      return h(e, t);
    }
    ((l.getIsInGenAiMvpFEEligibilityTest = c),
      (l.getIsNotInGenAiMvpTestGroups = d),
      (l.shouldShowGenAiMvpPFRWithQEExposure = m),
      (l.getIsEligibleForGenAIMvpPFRIntegration = p),
      (l.shouldShowGenAiMvpMFRWithQEExposure = _),
      (l.shouldShowGenAiMvpMFRWithoutQEExposure = f),
      (l.getIsEligibleForGenAIMvpMFRIntegration = g),
      (l.getGenAiMvpPreviewHubVariantWithExposure = y));
  },
  98,
);
