__d(
  "adsExperimentsPortfolioOptimizerWinnerAnalysis",
  [
    "fbt",
    "AdsCurrencyFormatter",
    "AdsExperimentsPortfolioOptimizerEstimatedResultTooltip.react",
    "GeoBaseText.react",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t,
        n,
        a = e.campaignAdgroupIDs,
        i = e.primaryRecommendedResult,
        l = e.testAdgroupPrimaryIDs,
        c = new Set(l),
        d =
          a.length > 0 &&
          a.every(function (e) {
            return c.has(e);
          }),
        m =
          (t =
            i == null || (n = i.breakdown) == null
              ? void 0
              : n.creative_combination) != null
            ? t
            : [],
        p = new Set(m),
        _ =
          p.size > 0 &&
          l.length > 0 &&
          p.size === l.length &&
          m.every(function (e) {
            return c.has(e);
          }),
        f =
          m.length > 0 &&
          m.every(function (e) {
            return !c.has(e);
          }),
        g =
          m.length > 0 &&
          l.length > m.length &&
          m.every(function (e) {
            return c.has(e);
          }),
        h = function (t) {
          var e,
            n,
            a = t.campaignEditURI,
            l = t.campaignName,
            c = t.cpaImprovementPercent,
            m = t.currency,
            p = t.objectiveName,
            h =
              a != null
                ? u.jsx(r("GeoLink.react"), {
                    href: a.toString(),
                    target: "_blank",
                    children: l,
                  })
                : l,
            y = c != null ? c + "%" : null,
            C = u.jsx(
              r("AdsExperimentsPortfolioOptimizerEstimatedResultTooltip.react"),
              {},
            ),
            b =
              c != null
                ? u.jsx(r("GeoBaseText.react"), {
                    color: "value",
                    size: "value",
                    weight: "bold",
                    children: s._(/*BTDS*/ "", [
                      s._param("cpaImprovementPercent", y),
                      s._param("objectiveName", p),
                    ]),
                  })
                : null,
            v = o("AdsCurrencyFormatter").formatCurrencyWithOptionalDecimals(
              m,
              ((e = i == null || (n = i.metrics) == null ? void 0 : n.cpa) !=
              null
                ? e
                : 0) * 100,
              !0,
            );
          return f
            ? u.jsxs(u.Fragment, {
                children: [
                  s._(/*BTDS*/ "", [
                    s._param("campaignName", h),
                    s._param("objectiveName", p),
                    s._param("cpa", v),
                  ]),
                  C,
                ],
              })
            : _ && d
              ? u.jsxs(u.Fragment, {
                  children: [
                    s._(/*BTDS*/ "", [
                      s._param("campaignName", h),
                      s._param("objectiveName", p),
                      s._param("cpa", v),
                    ]),
                    C,
                  ],
                })
              : c == null || c === 0
                ? u.jsxs(u.Fragment, {
                    children: [
                      s._(/*BTDS*/ "", [
                        s._param("campaignName", h),
                        s._param("objectiveName", p),
                        s._param("cpa", v),
                      ]),
                      C,
                    ],
                  })
                : g && d
                  ? u.jsxs(u.Fragment, {
                      children: [
                        s._(/*BTDS*/ "", [
                          s._param("campaignName", h),
                          s._param("cpaImprovementText", b),
                        ]),
                        C,
                      ],
                    })
                  : u.jsxs(u.Fragment, {
                      children: [
                        s._(/*BTDS*/ "", [
                          s._param("campaignName", h),
                          s._param("cpaImprovementText", b),
                        ]),
                        C,
                      ],
                    });
        },
        y;
      f || (_ && d)
        ? (y = null)
        : g && d
          ? (y = s._(/*BTDS*/ ""))
          : (y = s._(/*BTDS*/ ""));
      var C = (_ && d) || f;
      return {
        getComparisonText: h,
        comparisonChipText: y,
        hasTestAdgroupsOnlyInCampaign: d,
        isWinnerAllTestAdgroups: _,
        isWinnerBAUOnly: f,
        isWinnerPartialTestAdgroups: g,
        shouldHideWinningConfidence: C,
      };
    }
    l.default = c;
  },
  226,
);
