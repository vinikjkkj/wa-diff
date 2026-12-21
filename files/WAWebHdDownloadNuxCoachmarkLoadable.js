__d(
  "WAWebHdDownloadNuxCoachmarkLoadable",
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
          "WAWebHdDownloadNuxCoachmark.react",
        )
          .__setRef("WAWebHdDownloadNuxCoachmarkLoadable")
          .load();
      }, "HdDownloadNuxCoachmark"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function () {
          return s.jsx(s.Fragment, {});
        },
      });
    l.HdDownloadNuxCoachmarkLoadable = c;
  },
  98,
);
