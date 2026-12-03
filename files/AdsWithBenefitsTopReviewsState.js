__d(
  "AdsWithBenefitsTopReviewsState",
  ["ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "__ADS_WITH_BENEFITS_PENDING_TOP_REVIEWS__",
      u = "__ADS_WITH_BENEFITS_PENDING_TOP_REVIEWS_APPLIED__";
    function c(t) {
      (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
        ((window[s] = t), (window[u] = !1));
    }
    function d() {
      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var t = window[s];
        return Array.isArray(t) ? t : null;
      }
      return null;
    }
    function m() {
      (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
        ((window[s] = null), (window[u] = !1));
    }
    ((l.setPendingTopReviews = c),
      (l.getPendingTopReviews = d),
      (l.clearPendingTopReviews = m));
  },
  98,
);
