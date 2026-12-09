__d(
  "WAWebPowerAdminHubNavNuxLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLoadable")({
        loader: r("WAWebLazyLoadedRetriable")(function () {
          return r("JSResourceForInteraction")("WAWebPowerAdminHubNavNux.react")
            .__setRef("WAWebPowerAdminHubNavNuxLoadable")
            .load();
        }, "PowerAdminHubNavNux"),
        loading: function () {
          return s.jsx(s.Fragment, {});
        },
      }),
      c = u;
    l.default = c;
  },
  98,
);
