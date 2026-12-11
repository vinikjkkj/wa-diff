__d(
  "WAWebSharableEventNavNuxLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebSharableEventNavNux.react",
        )
          .__setRef("WAWebSharableEventNavNuxLoadable")
          .load();
        return e;
      }, "WAWebSharableEventNavNuxLoadable"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(s.Fragment, {});
        },
      });
    l.WAWebSharableEventNavNuxLoadable = c;
  },
  98,
);
