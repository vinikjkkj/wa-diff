__d(
  "AdsInsightsMetricConfig",
  ["AdsInsightsField", "AdsInsightsFields", "AdsInsightsStyle"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c =
        ((e = {}),
        (e[(s = r("AdsInsightsField")).RESULTS] = {
          id: s.RESULTS,
          color: (u = r("AdsInsightsStyle")).RESULTS,
        }),
        (e[s.SPEND] = { id: s.SPEND, color: u.SPEND }),
        (e[s.REACH] = { id: s.REACH, color: u.REACH }),
        (e[s.IMPRESSIONS] = { id: s.IMPRESSIONS, color: u.IMPRESSIONS }),
        e),
      d = [c[s.RESULTS], c[s.SPEND], c[s.REACH], c[s.IMPRESSIONS]],
      m = function (t) {
        return c[t];
      },
      p = d.map(function (e) {
        return e.id;
      }),
      _ = { showInSelector: !0 },
      f = function (t) {
        var e = m(t),
          n = t,
          r = o("AdsInsightsFields").getConfig(n);
        return babelHelpers.extends({}, _, r, e, {
          fields: [n],
          primaryField: n,
        });
      };
    ((l.ids = p), (l.buildConfig = f));
  },
  98,
);
