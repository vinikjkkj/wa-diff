__d(
  "WAWebUpcomingSharableCallsSourceLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebUpcomingSharableCallsSource.react",
        )
          .__setRef("WAWebUpcomingSharableCallsSourceLoadable")
          .load();
      }, "WAWebUpcomingSharableCallsSource"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function () {
          return s.jsx(s.Fragment, {});
        },
      }),
      d = c;
    l.default = d;
  },
  98,
);
