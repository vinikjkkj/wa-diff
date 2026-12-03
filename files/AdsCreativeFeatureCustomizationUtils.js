__d(
  "AdsCreativeFeatureCustomizationUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n;
      return (n = e.creative) == null ||
        (n = n.degrees_of_freedom_spec) == null ||
        (n = n.creative_features_spec) == null ||
        (n = n[t]) == null ||
        (n = n.customizations) == null
        ? void 0
        : n.toJS();
    }
    function l(e, t) {
      var n,
        r = (n = e.customizations) != null ? n : {};
      return babelHelpers.extends({}, e, {
        customizations: babelHelpers.extends({}, r, t),
      });
    }
    function s(e, t) {
      var n = e.customizations;
      if (n == null || n[t] == null) return e;
      var r = babelHelpers.extends({}, n);
      if ((delete r[t], Object.keys(r).length === 0)) {
        var o = babelHelpers.extends({}, e);
        return (delete o.customizations, o);
      }
      return babelHelpers.extends({}, e, { customizations: r });
    }
    ((i.getCreativeFeatureCustomizations = e),
      (i.mergeCustomizationToChangeSet = l),
      (i.deleteCustomizationFromChangeSet = s));
  },
  66,
);
