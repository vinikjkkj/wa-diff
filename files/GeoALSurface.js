__d(
  "GeoALSurface",
  [
    "AdsEditorSelectedIDsContext",
    "GeoPrivateLoggingUtils",
    "Surface.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["headingText", "logging", "name", "status"],
      s = ["capability", "metadata", "subsurface", "surface"],
      u,
      c = u || (u = o("react")),
      d = u.useContext;
    function m(t) {
      var n = d(o("AdsEditorSelectedIDsContext").AdsEditorSelectedIDsContext),
        a = o("GeoPrivateLoggingUtils").shouldLogGeoSurface(t.name, t.logging);
      if (!a && t.name !== "GeoModal")
        return c.jsx(c.Fragment, { children: t.children });
      var i = t.headingText,
        l = t.logging,
        u = t.name,
        m = t.status,
        p = babelHelpers.objectWithoutPropertiesLoose(t, e),
        _ = o("GeoPrivateLoggingUtils").getGeoSurfaceProps(u, l, m, i),
        f = o("AdsEditorSelectedIDsContext").resolveSelectedIDs(n),
        g = _.capability,
        h = _.metadata,
        y = _.subsurface,
        C = _.surface,
        b = babelHelpers.objectWithoutPropertiesLoose(_, s),
        v = babelHelpers.extends({}, h);
      ((f == null ? void 0 : f.adObjectIDs) != null &&
        (v.selected_ad_object_ids = f.adObjectIDs.join(",")),
        (f == null ? void 0 : f.adObjectLevel) != null &&
          (v.ad_object_level = f.adObjectLevel),
        (f == null ? void 0 : f.draftFragmentIDs) != null &&
          (v.selected_fragment_ids = f.draftFragmentIDs.join(",")));
      var S = C.logKey;
      y != null && (S = o("GeoPrivateLoggingUtils").getFullSurfaceString(S, y));
      var R =
        (g == null ? void 0 : g.nonInteractive) !== !0
          ? babelHelpers.extends({}, g, { trackVisibilityThreshold: 0.5 })
          : g;
      return a
        ? c.jsx(
            r("Surface.react"),
            babelHelpers.extends(
              { capability: R, metadata: v, surface: S },
              p,
              b,
            ),
          )
        : c.jsx(c.Fragment, { children: t.children });
    }
    ((m.displayName = m.name + " [from " + i.id + "]"), (l.default = m));
  },
  98,
);
