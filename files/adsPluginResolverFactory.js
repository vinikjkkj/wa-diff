__d(
  "adsPluginResolverFactory",
  [
    "invariant",
    "AdsPluginProbes",
    "adsLogPluginUsage",
    "adsMemoizeWithArgs",
    "adsMultipleKeyResolverGenerator",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return function (t) {
        return e
          .map(function (e) {
            return t[e];
          })
          .join("|");
      };
    }
    function u(t, n) {
      var a = r("adsMultipleKeyResolverGenerator")(n);
      return {
        resolve: r("adsMemoizeWithArgs")(
          function (e) {
            var n = o("AdsPluginProbes").readPluginsUnprobed(t),
              i = n.reduce(function (t, n) {
                return a(e, t, n);
              }, null);
            return (
              i == null && s(0, 11834, n[0] && n[0].type, JSON.stringify(e)),
              o("AdsPluginProbes").firePluginProbe(i),
              r("gkx")("20356") && o("adsLogPluginUsage").logPluginUsage(i),
              babelHelpers.extends({}, i, { pivots: e })
            );
          },
          e(n),
          i.id + ".resolve",
        ),
      };
    }
    l.default = u;
  },
  98,
);
