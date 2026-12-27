__d(
  "AdLimitsErrorCardStrings",
  [
    "fbt",
    "AdLimitsAdLimitStatusEnum",
    "AdLimitsMultiplePageError",
    "AdLimitsSinglePageError",
    "AdLimitsStatusUtils",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t,
        n,
        a = e.adAccount,
        i = e.adsCount,
        l = e.isSinglePage,
        s = e.pageStatuses,
        u = Array.from(s.getPageIds())[0],
        c = s.byPageId(u),
        m = c.pageName,
        p = (t = c.scopeLimit) != null ? t : 0,
        _ = c.pageLimit,
        f = s.getRunningStatuses(),
        g = s.getOverallLimitStatuses(),
        h = o("AdLimitsStatusUtils").isAtOrAboveLimitStatus(
          (n = c.scopeLimitStatus) != null
            ? n
            : r("AdLimitsAdLimitStatusEnum").BELOW,
        );
      return c.plugin != null && r("isTruthy")(l) && a != null
        ? d(i)
        : f.size === 1
          ? f.has("ACTIVE")
            ? h
              ? o(
                  "AdLimitsSinglePageError",
                ).singleStatusRunningAdExceedScopeLimitError(m, p)
              : o(
                  "AdLimitsSinglePageError",
                ).singleStatusRunningAdExceedPageLimitError(m, _)
            : g.has(r("AdLimitsAdLimitStatusEnum").AT_LIMIT)
              ? h
                ? o(
                    "AdLimitsSinglePageError",
                  ).singleStatusNonRunningAdReachScopeLimitError(m, p)
                : o(
                    "AdLimitsSinglePageError",
                  ).singleStatusNonRunningAdReachPageLimitError(m, _)
              : h
                ? o(
                    "AdLimitsSinglePageError",
                  ).singleStatusNonRunningAdExceedScopeLimitError(m, p)
                : o(
                    "AdLimitsSinglePageError",
                  ).singleStatusNonRunningAdExceedPageLimitError(m, _)
          : g.has(r("AdLimitsAdLimitStatusEnum").AT_LIMIT)
            ? h
              ? o(
                  "AdLimitsSinglePageError",
                ).mixedRunningStatusAdReachScopeLimitError(m, p)
              : o(
                  "AdLimitsSinglePageError",
                ).mixedRunningStatusAdReachPageLimitError(m, _)
            : h
              ? o(
                  "AdLimitsSinglePageError",
                ).mixedRunningStatusAdExceedScopeLimitError(m, p)
              : o(
                  "AdLimitsSinglePageError",
                ).mixedRunningStatusAdExceedPageLimitError(m, _);
    }
    function u(e) {
      var t = e.getRunningStatuses(),
        n = e.getOverallLimitStatuses(),
        a = Array.from(
          e.byOverallLimitStatuses(
            o("AdLimitsStatusUtils").REACHED_LIMIT_STATUSES,
          ),
        );
      if (t.size === 1 && n.size === 1) {
        if (t.has("ACTIVE"))
          return o("AdLimitsMultiplePageError").runningAdsExceedLimitError(a);
        if (n.has(r("AdLimitsAdLimitStatusEnum").AT_LIMIT))
          return o("AdLimitsMultiplePageError").nonRunningAdsReachLimitError(a);
      }
      return o("AdLimitsMultiplePageError").mixedRunningAdsMixedLimitError(a);
    }
    function c(t) {
      return t.pageStatuses.getPageIds().size === 1 ? e(t) : u(t.pageStatuses);
    }
    function d(e) {
      var t = o("AdLimitsStatusUtils").adLimitLearnMoreLink();
      return s._(/*BTDS*/ "", [s._plural(e), s._param("Learn More link", t)]);
    }
    l.errorCardOverLimit = c;
  },
  226,
);
