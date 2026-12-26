__d(
  "AdsGuidanceActionsRawFbts",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._(/*BTDS*/ ""),
      u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = function (t) {
        return s._(/*BTDS*/ "", [
          s._plural(t, "ads"),
          s._plural(t),
          s._plural(t),
        ]);
      },
      y = function (t) {
        return s._(/*BTDS*/ "", [
          s._plural(t, "ads"),
          s._plural(t),
          s._plural(t),
        ]);
      },
      C = function (t) {
        return s._(/*BTDS*/ "", [s._plural(t)]);
      },
      b = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._plural(t, "ads"),
          s._plural(t),
          s._plural(n, "errors"),
          s._plural(t),
        ]);
      },
      v = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._plural(t, "ads"),
          s._plural(t),
          s._plural(n, "errors"),
          s._plural(t),
        ]);
      },
      S = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._plural(t, "ads"),
          s._plural(t),
          s._plural(n, "errors"),
          s._plural(t),
        ]);
      },
      R = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._plural(t, "ads"),
          s._plural(t),
          s._plural(n, "errors"),
          s._plural(t),
        ]);
      },
      L = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._plural(t, "ad sets"),
          s._plural(t),
          s._plural(n, "errors"),
          s._plural(t),
        ]);
      },
      E = function (t) {
        return s._(/*BTDS*/ "", [s._plural(t, "number")]);
      },
      k = function (t) {
        return s._(/*BTDS*/ "", [s._plural(t)]);
      },
      I = function (t) {
        return s._(/*BTDS*/ "", [s._plural(t)]);
      },
      T = function (t) {
        return s._(/*BTDS*/ "", [s._plural(t, "number")]);
      },
      D = function (t) {
        return s._(/*BTDS*/ "", [s._plural(t, "number")]);
      },
      x = function (t, n) {
        switch (n) {
          case "warnings":
            return s._(/*BTDS*/ "", [s._plural(t, "number")]);
          case "errors":
            return s._(/*BTDS*/ "", [s._plural(t, "number")]);
          case "extended_alpha":
            return s._(/*BTDS*/ "");
          default:
            return s._(/*BTDS*/ "", [s._plural(t, "number")]);
        }
      },
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ "");
    ((l.ACTIONS_COLUMN_HEADER = e),
      (l.ACTIONS_COLUMN_HEADER_RENAMED = u),
      (l.SCORE_COLUMN_HEADER = c),
      (l.ACTIONS_AD_ERRORS = d),
      (l.ACTIONS_AD_ERROR = m),
      (l.ACTIONS_AD_WARNINGS = p),
      (l.ACTIONS_CAMPAIGN_ERRORS = _),
      (l.ACTIONS_CAMPAIGN_GROUP_ERRORS = f),
      (l.ACTIONS_CAMPAIGN_WARNINGS = g),
      (l.getPublishBlockingAdErrorsInCampaignText = h),
      (l.getPublishBlockingAdErrorsInCampaignGroupText = y),
      (l.getViewPublishBlockingAdsText = C),
      (l.getSomeAdErrorsInCampaignText = b),
      (l.getSomeAdErrorsInCampaignTextForMAIBA = v),
      (l.getSomeAdErrorsInCampaignGroupText = S),
      (l.getSomeAdErrorsInCampaignGroupTextForMAIBA = R),
      (l.getSomeCampaignErrorsInCampaignGroupText = L),
      (l.getRecommendationCountText = E),
      (l.getWarningCountText = k),
      (l.getErrorCountText = I),
      (l.getErrorCountWithLabelText = T),
      (l.getWarningCountWithLabelText = D),
      (l.getSeeMoreButton = x),
      (l.TOP_RECOMMENDATION = $),
      (l.RECOMMENDATION = P),
      (l.PRECREATE_RECOMMENDATION = N));
  },
  226,
);
