__d(
  "adsUEditorAdgroupLatePaddedVideoMutator",
  [
    "AdsCreativeFeatureCustomizationUtils",
    "AdsCreativeFeaturesPlatformMutators",
    "AdsCreativeFlexAssetUtils",
    "AdsMutators",
    "adsUEditorAdgroupSFPACMutators",
    "applyVideoEnhancementTabSelections",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a, i;
      if (o("AdsCreativeFlexAssetUtils").hasMultiMediaOrPostInMSS(e)) return e;
      var l = n.croppingChangeSets,
        s = n.videoEnhancementResults,
        u = n.videoEnhancementTabSelections,
        c =
          (a =
            (i = o(
              "AdsCreativeFeatureCustomizationUtils",
            ).getCreativeFeatureCustomizations(e, "pac_recomposition")) == null
              ? void 0
              : i.recomposition_type) != null
            ? a
            : {},
        d = r("applyVideoEnhancementTabSelections")(c, u, s),
        m = o("AdsCreativeFeaturesPlatformMutators").mutateAdgroupForFeature(
          e,
          {
            enroll_status: "OPT_IN",
            customizations: { recomposition_type: d },
          },
          "pac_recomposition",
          "DEFAULT",
        ),
        p = r("adsUEditorAdgroupSFPACMutators")(
          t.account,
          t.canUseMixedFormats,
          l,
          t.parentData,
          t.placementEligibilities,
          t.placementsByAspectRatio,
          t.supportedPACAssetGroups,
          void 0,
          void 0,
          void 0,
          s,
          u,
        );
      return o("AdsMutators").chain.apply(o("AdsMutators"), p)(m);
    }
    l.default = e;
  },
  98,
);
