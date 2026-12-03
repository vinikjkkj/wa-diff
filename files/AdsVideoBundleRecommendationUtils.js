__d(
  "AdsVideoBundleRecommendationUtils",
  [
    "AdsAPlusCFastTrackV2Utils",
    "AdsAPlusCStickyOptOutUtils",
    "AdsCreativeEnrollmentDefaultOnUtils",
    "AdsGovernedCreativeFeaturesMutators",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["video_filtering", "video_uncrop", "video_auto_crop"],
      s = {
        video_filtering: ["video_uncrop", "video_auto_crop"],
        video_uncrop: ["video_filtering", "video_auto_crop"],
        video_auto_crop: ["video_filtering", "video_uncrop"],
      },
      u = {
        video_filtering: "VIDEO_FILTERING_DEFAULT_ON",
        video_uncrop: "VIDEO_UNCROP_DEFAULT_ON",
        video_auto_crop: "VIDEO_AUTOCROP_DEFAULT_ON",
      },
      c = {
        video_filtering: "video_filtering",
        video_uncrop: "video_uncrop",
        video_auto_crop: "video_auto_crop",
      };
    function d(e, t) {
      var n,
        r,
        o,
        a,
        i =
          (n = e.creative) == null || (n = n.degrees_of_freedom_spec) == null
            ? void 0
            : n.creative_features_spec;
      if (i == null) return null;
      switch (t) {
        case "video_filtering":
          return (r = i.video_filtering) == null ? void 0 : r.enroll_status;
        case "video_uncrop":
          return (o = i.video_uncrop) == null ? void 0 : o.enroll_status;
        case "video_auto_crop":
          return (a = i.video_auto_crop) == null ? void 0 : a.enroll_status;
        default:
          return null;
      }
    }
    function m(e, t) {
      var n,
        r,
        o,
        a,
        i =
          (n = e.creative) == null || (n = n.degrees_of_freedom_spec) == null
            ? void 0
            : n.creative_features_spec;
      if (i == null) return null;
      switch (t) {
        case "video_filtering":
          return (r = i.video_filtering) == null ||
            (r = r.action_metadata) == null
            ? void 0
            : r.type;
        case "video_uncrop":
          return (o = i.video_uncrop) == null || (o = o.action_metadata) == null
            ? void 0
            : o.type;
        case "video_auto_crop":
          return (a = i.video_auto_crop) == null ||
            (a = a.action_metadata) == null
            ? void 0
            : a.type;
        default:
          return null;
      }
    }
    function p(e, t, n, a, i) {
      if (a) return "skip_published";
      if (!r("gkx")("3154")) return "gk_off";
      if (o("AdsAPlusCFastTrackV2Utils").isAccountSensitiveForFastTrackV2())
        return "skip_fasttrack_sensitive";
      var l = d(t, e);
      if (l === "OPT_IN") return "skip_already_opted_in";
      var p = m(t, e);
      if (p === "REFRESH") return "skip_refresh";
      if (l === "OPT_OUT" && p === "MANUAL") return "skip_manual_sticky";
      var _ = c[e];
      if (
        _ != null &&
        o("AdsAPlusCStickyOptOutUtils").isAPlusCFeatureStickyOptedOut(_)
      )
        return "skip_manual_sticky";
      if (f(e, i)) return "skip_governor_veto";
      var g = u[e];
      if (g == null || !(n != null && n.includes(g))) return "not_eligible";
      var h = s[e];
      if (h == null) return "no_sibling_opted_in";
      for (var y of h) {
        var C = d(t, y);
        if (C === "OPT_IN") return "bundle";
      }
      return "no_sibling_opted_in";
    }
    function _(e) {
      var t = c[e];
      return (
        t != null &&
        o("AdsAPlusCStickyOptOutUtils").isAPlusCFeatureStickyOptedOut(t)
      );
    }
    function f(e, t) {
      return (
        o(
          "AdsGovernedCreativeFeaturesMutators",
        ).isCreativeEnrollmentGovernanceEnabled() &&
        t != null &&
        o(
          "AdsCreativeEnrollmentDefaultOnUtils",
        ).getCreativeEnrollmentDefaultOnEligibility(t, e) === !1
      );
    }
    ((l.getBundleRecommendationDecision = p),
      (l.isVideoBundleFeatureStickyOptedOut = _),
      (l.isVideoBundleFeatureGovernorVetoed = f),
      (l.VIDEO_BUNDLE_FEATURES = e));
  },
  98,
);
