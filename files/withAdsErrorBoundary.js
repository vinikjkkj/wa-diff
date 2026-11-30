__d(
  "withAdsErrorBoundary",
  [
    "AdsErrorBoundary.react",
    "react",
    "useHeroErrorMetadata",
    "useHeroFailTrigger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useCallback;
    function c(e, t, n) {
      function o(o) {
        var a = n != null ? n : {},
          i = a.fallbackComponent,
          l = r("useHeroFailTrigger")(),
          c = r("useHeroErrorMetadata")(),
          d = u(
            function (e, t) {
              l({ description: t, error: e });
            },
            [l],
          );
        return s.jsx(r("AdsErrorBoundary.react"), {
          augmentError: c,
          fallbackComponent: i,
          moduleName: e,
          onError: d,
          children: s.jsx(t, babelHelpers.extends({}, o)),
        });
      }
      return ((o.displayName = o.name + " [from " + i.id + "]"), o);
    }
    l.default = c;
  },
  98,
);
