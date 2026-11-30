__d(
  "AdsProgressiveDisclosureUnifiedEngagementVariation",
  [
    "AdsAPIObjectives",
    "AdsProgressiveDisclosureUtils",
    "EngagementUnitificationGating",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useMemo;
    function u(e, t) {
      var n = o("EngagementUnitificationGating").getEULaunch1AudienceExperiment(
          e,
        ),
        r = o(
          "EngagementUnitificationGating",
        ).isEUCreateEditDuplicationNUXEnabled(e);
      return n || r
        ? o("AdsProgressiveDisclosureUtils").ProgressiveDisclosureVariation
            .StaticExtended
        : null;
    }
    function c(e) {
      var t = o("EngagementUnitificationGating").getEULaunch1AudienceExperiment(
          !1,
        ),
        n = o(
          "EngagementUnitificationGating",
        ).isEUCreateEditDuplicationNUXEnabled(!1);
      return t || n ? "static_extended_with_hidden_suggestion" : "none";
    }
    function d(e) {
      return e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT
        ? !1
        : u(!1) ===
            o("AdsProgressiveDisclosureUtils").ProgressiveDisclosureVariation
              .StaticExtended ||
            o("EngagementUnitificationGating").getEULaunch1AudienceExperiment(
              !1,
            ) === !0 ||
            o(
              "EngagementUnitificationGating",
            ).isEUCreateEditDuplicationNUXEnabled(!1);
    }
    function m(e) {
      return s(
        function () {
          return e == null ? !1 : d(e);
        },
        [e],
      );
    }
    ((l.getProgressiveDisclosureUnifiedEngagementVariation = u),
      (l.getProgressiveDisclosureUnifiedEngagementVariationString = c),
      (l.getIsPGDEngagementUnificationTestVariation = d),
      (l.useIsPGDEngagementUnificationExpStaticExtendedVariation = m));
  },
  98,
);
