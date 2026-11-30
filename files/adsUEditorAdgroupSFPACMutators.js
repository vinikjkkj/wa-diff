__d(
  "adsUEditorAdgroupSFPACMutators",
  [
    "AdsCreativeFeatureCustomizationUtils",
    "AdsCreativeFeaturesPlatformMutators",
    "AdsCreativeOptimizationToolsAspectRatioUtils",
    "AdsImageIDUtils",
    "AdsImageRecompositionUtils",
    "adsUEditorAdgroupOMPImageCropMutator",
    "adsUEditorAdgroupOMPVideoCropMutator",
    "adsUEditorAdgroupSFPACVideoCustomizationMap",
    "applyRecompositionTabSelections",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, o, a, i, l, c, d, m, p) {
      var _ = u(n, r, o, l, c, d),
        f = s(e, t, r, a, i, n, m, p);
      return [_, f].filter(Boolean);
    }
    function s(e, t, n, a, i, l, s, u) {
      var c = r("adsUEditorAdgroupSFPACVideoCustomizationMap")(l, s, u);
      return c.size === 0
        ? null
        : function (l) {
            var s = r("nullthrows")(n.get(l.id)),
              u = s.campaign,
              d = s.campaignGroup,
              m = s.specPlugin,
              p = o(
                "AdsCreativeOptimizationToolsAspectRatioUtils",
              ).getPacSupportedAssetGroups(a, i);
            return r("adsUEditorAdgroupOMPVideoCropMutator")(
              l,
              d,
              e,
              t,
              u,
              m,
              p,
              c,
              !1,
            );
          };
    }
    function u(e, t, n, a, i, l) {
      var s = e
        .mapEntries(function (e) {
          var t,
            n = e[0],
            r = e[1],
            s = (r == null ? void 0 : r.type) === "image" ? r : null,
            u =
              (s == null ? void 0 : s.id) &&
              o("AdsImageIDUtils").getImageHashFromID(s.id),
            c = (r == null ? void 0 : r.type) === "image" ? r.crops : null,
            d = s == null ? void 0 : s.asset.getValue(),
            m = c != null && Object.keys(c).length > 0,
            p =
              (l == null ? void 0 : l[n]) === "adjusted"
                ? i == null
                  ? void 0
                  : i.get(n)
                : null,
            _ = p != null && p.status === "success" && p.imageHash !== "",
            f = m && !_ ? (a == null ? void 0 : a.get(n)) : null,
            g = d
              ? {
                  format: "image",
                  crops: _ || f != null ? null : c,
                  hash: _
                    ? p == null
                      ? void 0
                      : p.imageHash
                    : f != null
                      ? null
                      : u,
                  height: d.height,
                  isSphericalPhoto: d.isSphericalPhoto,
                  name: null,
                  url: _
                    ? (t = p == null ? void 0 : p.imageURL) != null
                      ? t
                      : d.url
                    : f != null
                      ? f
                      : d.url,
                  width: d.width,
                }
              : null;
          return [n, g];
        })
        .filter(Boolean);
      if (s.size === 0) return null;
      var u = {};
      return (
        e.forEach(function (e, t) {
          var n = i == null ? void 0 : i.get(t);
          (e == null ? void 0 : e.type) === "image" &&
            (l == null ? void 0 : l[t]) === "adjusted" &&
            (n == null ? void 0 : n.status) === "success" &&
            n.imageHash !== "" &&
            (u[t] = "adjusted");
        }),
        function (e) {
          var a,
            l,
            c = r("adsUEditorAdgroupOMPImageCropMutator")(e, s, t, n);
          if (
            i == null ||
            Object.keys(u).length === 0 ||
            !o(
              "AdsImageRecompositionUtils",
            ).isRecompositionSeedAfterSmartCropEnabled({ silent: !0 })
          )
            return c;
          var d =
            (a =
              (l = o(
                "AdsCreativeFeatureCustomizationUtils",
              ).getCreativeFeatureCustomizations(c, "pac_recomposition")) ==
              null
                ? void 0
                : l.recomposition_type) != null
              ? a
              : {};
          return o(
            "AdsCreativeFeaturesPlatformMutators",
          ).mutateAdgroupForFeature(
            c,
            {
              enroll_status: "OPT_IN",
              customizations: {
                recomposition_type: r("applyRecompositionTabSelections")(
                  d,
                  u,
                  i,
                  {},
                ),
              },
            },
            "pac_recomposition",
            "DEFAULT",
          );
        }
      );
    }
    l.default = e;
  },
  98,
);
