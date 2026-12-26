__d(
  "AdsInsightsCreativeGenerationInsightsUtils",
  ["fbt", "gkx", "qex"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = function () {
        var e;
        return r("gkx")("17257")
          ? !0
          : (e = r("qex")._("1837")) != null
            ? e
            : !1;
      },
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = function (t) {
        return t != null ? Math.abs(Math.round(t * 100)) : null;
      },
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T =
        ((u = {}),
        (u.creative_diversity_label =
          ((e = {}),
          (e.creative_diversity_label = { title: b, description: C }),
          (e.reach = { title: b, description: R }),
          e)),
        u),
      D = function (t) {
        return v;
      },
      x = function (t, n) {
        return t.find(function (e) {
          var t;
          return (
            e.recommendation_type === "gen_ai_mvp" &&
            (e == null ||
            (t = e.campaigns_ids) == null ||
            (t = t.nodes) == null ||
            (t = t.map(function (e) {
              return e == null ? void 0 : e.id;
            })) == null
              ? void 0
              : t.includes(n))
          );
        });
      };
    ((l.isCreativeDiversityExperimentEnabled = c),
      (l.RELATED_RECOMMENDATION_FBT = d),
      (l.SEE_INSPIRATION_FBT = m),
      (l.LEARN_MORE_FBT = p),
      (l.UPDATE_AD_IMAGERY_FBT = _),
      (l.UPLOAD_NEW_MEDIA_FBT = f),
      (l.UPLOAD_NEW_MEDIA_FOR_BETTER_RESULTS_FBT = g),
      (l.getCreativeDiversityReachDecreasePercentage = h),
      (l.CREATIVE_DIVERSITY_IN_REACH_FBT = y),
      (l.AVERAGE_DAILY_REACH_FBT = S),
      (l.UPLOAD_MEDIA_MULTI_MEDIA_DESCRIPTION_FBT = L),
      (l.UPLOAD_MEDIA_SINGLE_MEDIA_DESCRIPTION_FBT = E),
      (l.RELATED_MEDIA_DESCRIPTION_FBT = k),
      (l.RELATED_MEDIA_CROPS_INFO_FBT = I),
      (l.CreativeGenerationPopoverContentMap = T),
      (l.getRelatedMediaHeader = D),
      (l.getGenAIRecommendation = x));
  },
  226,
);
